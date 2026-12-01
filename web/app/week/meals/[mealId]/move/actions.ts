"use server"

import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"

import { db } from "@/lib/db"
import { loadOwnedMeal } from "@/lib/db/queries/week"
import { claimWeekVersion } from "@/lib/db/queries/week-version"
import { weekMeal } from "@/lib/db/schema"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { MOVE_MESSAGES, StaleWeekError, applyMove, moveOptions } from "@/lib/reschedule"
import { revalidateWeek } from "@/lib/revalidate"
import { authorize, weekBase } from "@/lib/viewer"

/**
 * "Correr plato": moves a pending dish to a later meal, with the cascade. A dish with
 * no room left stays pending in the original meal, so it goes to next week first.
 * It continues "Comí afuera", so a link needs that permission.
 */
export async function moveDish(
  weekId: string,
  version: number,
  pendingId: string,
  targetId: string,
  token?: string,
): Promise<{ error: string } | void> {
  const viewer = await authorize(token, "mark_ate_out")
  if ("error" in viewer) return viewer
  if (!targetId) return { error: MOVE_MESSAGES.noTarget }
  const owned = await loadOwnedMeal(viewer.householdId, pendingId)
  if (!owned || owned.state.week.id !== weekId || owned.meal.state !== "pending") {
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  const now = new Date()
  const { meals } = owned.state
  if (owned.state.week.version !== version) return { error: MOVE_MESSAGES.stale }
  if (!moveOptions(owned.meal, meals, now).some((m) => m.id === targetId)) return { error: MOVE_MESSAGES.stale }

  const { meals: after, toNextWeek } = applyMove(meals, pendingId, targetId, now)
  const changed = after.filter((m, i) => m.recipeId !== meals[i].recipeId || m.state !== meals[i].state)
  // The dish with no room stays pending where the moved one was.
  const overflow = toNextWeek.length > 0 ? meals.find((m) => m.dish?.name === toNextWeek[0].name)?.recipeId : null

  try {
    await claimWeekVersion(weekId, version)
    await db.batch([
      db
        .update(weekMeal)
        .set(overflow ? { state: "pending", recipeId: overflow } : { state: "moved", recipeId: null })
        .where(eq(weekMeal.id, pendingId)),
      ...changed
        .filter((m) => m.id !== pendingId)
        .map((m) => db.update(weekMeal).set({ recipeId: m.recipeId, buildError: null }).where(eq(weekMeal.id, m.id))),
    ])
  } catch (error) {
    if (error instanceof StaleWeekError) return { error: MOVE_MESSAGES.stale }
    console.error("Move dish failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }

  revalidateWeek()
  redirect(`${weekBase(viewer)}?moved=${targetId}`)
}
