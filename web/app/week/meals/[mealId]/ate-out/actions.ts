"use server"

import { and, eq, sql } from "drizzle-orm"
import { redirect } from "next/navigation"

import { applyAteOut, validateAteOut } from "@/lib/ate-out"
import { db } from "@/lib/db"
import { loadPurchases } from "@/lib/db/queries/purchases"
import { loadOwnedMeal } from "@/lib/db/queries/week"
import { week, weekMeal, weekMealAttendee } from "@/lib/db/schema"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { revalidateWeek } from "@/lib/revalidate"
import { authorize, weekBase } from "@/lib/viewer"

/**
 * "Marcar comí afuera". `personIds` is everyone who ate out. If the dish becomes
 * pending it opens "¿A qué comida lo corres?"; otherwise it goes back to Mi semana.
 */
export async function markAteOut(
  mealId: string,
  personIds: string[],
  token?: string,
): Promise<{ error: string } | void> {
  const viewer = await authorize(token, "mark_ate_out")
  if ("error" in viewer) return viewer
  const invalid = validateAteOut(personIds)
  if (invalid) return { error: invalid }

  const owned = await loadOwnedMeal(viewer.householdId, mealId)
  if (!owned || !owned.meal.dish || owned.meal.state === "moved") return { error: PEOPLE_MESSAGES.unexpected }
  const { meal, state } = owned

  const purchases = await loadPurchases(state.week.id)
  // A dish carried from last week also has its ingredients at home, bought or not this week.
  const covered = meal.carriedFromMealId !== null || purchases.some((p) => p.mealIds.includes(meal.id))
  const result = applyAteOut(meal, personIds, covered)
  const menuChanged = result.clearDish || result.state !== meal.state

  try {
    await db.batch([
      db
        .update(weekMeal)
        .set({ state: result.state, ...(result.clearDish ? { recipeId: null, buildError: null } : {}) })
        .where(eq(weekMeal.id, meal.id)),
      ...result.attendees.map((a) =>
        db
          .update(weekMealAttendee)
          .set({ ateOut: a.ateOut })
          .where(and(eq(weekMealAttendee.weekMealId, meal.id), eq(weekMealAttendee.personId, a.personId))),
      ),
      ...(menuChanged
        ? [
            db
              .update(week)
              .set({ version: sql`${week.version} + 1` })
              .where(eq(week.id, state.week.id)),
          ]
        : []),
    ])
  } catch (error) {
    console.error("Ate out failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }

  revalidateWeek()
  const base = weekBase(viewer)
  redirect(result.state === "pending" ? `${base}/meals/${meal.id}/move` : `${base}?ateOut=${meal.id}`)
}
