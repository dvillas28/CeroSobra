import { and, eq, inArray, sql } from "drizzle-orm"

import { AiUnavailableError, generateMenu } from "@/lib/ai/menu-generate"
import { db } from "@/lib/db"
import { loadMaxRepeats } from "@/lib/db/queries/household"
import { loadPantry } from "@/lib/db/queries/purchases"
import { saveRecipes } from "@/lib/db/queries/recipes"
import { loadWeekState } from "@/lib/db/queries/week"
import { week, weekMeal } from "@/lib/db/schema"
import { type MealRequest, mealKey, normalizeDishName } from "@/lib/menu-validate"
import { pantryLeftovers } from "@/lib/pantry"
import type { Dish } from "@/lib/types"
import { eatsSomeone } from "@/lib/week-builder"

export type BuildResult = { built: number; failed: number; unavailable: boolean }

/**
 * Fills every planned meal without a dish: one Gemini call (plus retries) for
 * the whole set. Accepted dishes go to the recipe book; meals that still fail
 * keep no dish and remember why, so the menu page can explain it.
 */
export async function runMenuBuild(householdId: string, weekId: string): Promise<BuildResult> {
  const state = await loadWeekState(weekId)
  // A meal where everybody ate out before buying keeps no dish on purpose.
  const pending = state.meals.filter((m) => m.state === "planned" && m.dish === null && eatsSomeone(m))
  if (pending.length === 0) return { built: 0, failed: 0, unavailable: false }

  const requests: MealRequest[] = pending.map((m) => ({
    key: mealKey(m),
    date: m.date,
    meal: m.meal,
    cookTime: m.cookTime,
    attendees: m.attendees,
  }))
  const fixed: Dish[] = state.meals.flatMap((m) => (m.dish ? [m.dish] : []))
  const [maxRepeats, pantry] = await Promise.all([loadMaxRepeats(householdId), loadPantry(householdId)])
  const idByKey = new Map(pending.map((m) => [mealKey(m), m.id]))
  const pendingIds = pending.map((m) => m.id)

  let accepted: Map<string, Dish>
  try {
    const result = await generateMenu({ requests, maxRepeats, fixed, pantry: pantryLeftovers(pantry) })
    accepted = result.accepted
    if (result.failed.size > 0) console.warn("Menu build: meals still invalid", Object.fromEntries(result.failed))
  } catch (error) {
    if (!(error instanceof AiUnavailableError)) throw error
    console.error("Menu build: AI unavailable", error.cause)
    await db.update(weekMeal).set({ buildError: "unavailable" }).where(inArray(weekMeal.id, pendingIds))
    return { built: 0, failed: pending.length, unavailable: true }
  }

  const recipeIds = await saveRecipes(householdId, [...accepted.values()])
  const builtIds = new Set<string>()
  const updates = [...accepted].map(([key, dish]) => {
    const id = idByKey.get(key) as string
    builtIds.add(id)
    return db
      .update(weekMeal)
      .set({ recipeId: recipeIds.get(normalizeDishName(dish.name)), buildError: null })
      .where(and(eq(weekMeal.id, id), eq(weekMeal.weekId, weekId)))
  })
  const failedIds = pendingIds.filter((id) => !builtIds.has(id))

  await db.batch([
    db
      .update(week)
      .set({ version: sql`${week.version} + 1` })
      .where(eq(week.id, weekId)),
    ...updates,
    ...(failedIds.length > 0
      ? [db.update(weekMeal).set({ buildError: "invalid" }).where(inArray(weekMeal.id, failedIds))]
      : []),
  ])

  return { built: builtIds.size, failed: failedIds.length, unavailable: false }
}
