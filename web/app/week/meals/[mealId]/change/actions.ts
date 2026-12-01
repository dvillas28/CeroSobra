"use server"

import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"

import { AiUnavailableError, generateMenu } from "@/lib/ai/menu-generate"
import { CHANGE_MESSAGES, type ChangeFrom, returnPath } from "@/lib/change-dish"
import { isMealPast } from "@/lib/dates"
import { db } from "@/lib/db"
import { loadMaxRepeats } from "@/lib/db/queries/household"
import { loadPantry, loadPurchases } from "@/lib/db/queries/purchases"
import { loadRecipes, saveRecipes } from "@/lib/db/queries/recipes"
import { loadOwnedMeal } from "@/lib/db/queries/week"
import { claimWeekVersion } from "@/lib/db/queries/week-version"
import { weekMeal } from "@/lib/db/schema"
import { mealKey, normalizeDishName } from "@/lib/menu-validate"
import { leftoversAfterWeek, pantryLeftovers } from "@/lib/pantry"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { recipeOptions } from "@/lib/recipe-options"
import { MOVE_MESSAGES, StaleWeekError } from "@/lib/reschedule"
import { revalidateWeek } from "@/lib/revalidate"
import { authorize, weekBase } from "@/lib/viewer"

export type ChangeChoice = { recipeId: string } | { generate: true }

/**
 * "Usar este plato" or "Generar plato nuevo con IA" for one meal. The new dish must
 * pass rules 1 to 5 there; the week's version guards against a change made meanwhile.
 */
export async function changeDish(
  weekId: string,
  version: number,
  mealId: string,
  choice: ChangeChoice,
  from: ChangeFrom,
  token?: string,
): Promise<{ error: string } | void> {
  const viewer = await authorize(token, "change_dish")
  if ("error" in viewer) return viewer
  const { householdId } = viewer
  const owned = await loadOwnedMeal(householdId, mealId)
  const now = new Date()
  if (!owned || owned.state.week.id !== weekId || owned.meal.state !== "planned" || isMealPast(owned.meal, now)) {
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  const { meal, state } = owned
  if (state.week.version !== version) return { error: MOVE_MESSAGES.stale }

  const others = state.meals.filter((m) => m.id !== meal.id)
  const [maxRepeats, pantry, purchases] = await Promise.all([
    loadMaxRepeats(householdId),
    loadPantry(householdId, now),
    loadPurchases(weekId),
  ])
  const coveredIds = new Set(purchases.flatMap((p) => p.mealIds))
  const left = leftoversAfterWeek(pantry, others, now, (id) => coveredIds.has(id))

  let recipeId: string
  if ("recipeId" in choice) {
    const options = recipeOptions(meal, await loadRecipes(householdId), others, left, maxRepeats)
    if (!options.some((o) => o.recipe.id === choice.recipeId)) return { error: MOVE_MESSAGES.stale }
    recipeId = choice.recipeId
  } else {
    try {
      const fixed = others.flatMap((m) => (m.dish && m.state !== "moved" ? [m.dish] : []))
      const request = { key: mealKey(meal), date: meal.date, meal: meal.meal, cookTime: meal.cookTime, attendees: meal.attendees }
      // The current dish counts as used, so the AI proposes a different one.
      const { accepted } = await generateMenu({
        requests: [request],
        maxRepeats,
        fixed: meal.dish ? [...fixed, ...Array.from({ length: maxRepeats }, () => meal.dish!)] : fixed,
        pantry: pantryLeftovers(left),
      })
      const dish = accepted.get(request.key)
      if (!dish) return { error: CHANGE_MESSAGES.invalid }
      const ids = await saveRecipes(householdId, [dish])
      recipeId = ids.get(normalizeDishName(dish.name)) as string
    } catch (error) {
      if (error instanceof AiUnavailableError) return { error: CHANGE_MESSAGES.unavailable }
      console.error("Change dish failed", error)
      return { error: PEOPLE_MESSAGES.unexpected }
    }
  }

  try {
    await claimWeekVersion(weekId, version)
    await db.update(weekMeal).set({ recipeId, buildError: null }).where(eq(weekMeal.id, meal.id))
  } catch (error) {
    if (error instanceof StaleWeekError) return { error: MOVE_MESSAGES.stale }
    console.error("Change dish failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }

  revalidateWeek()
  redirect(`${returnPath(from, weekBase(viewer))}?changed=${meal.id}`)
}
