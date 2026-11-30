"use server"

import { redirect } from "next/navigation"

import type { StartWeekInput } from "@/app/onboarding/start/actions"
import { addDays, todayInChile } from "@/lib/dates"
import { createWeek, findActiveWeekId, loadWeekState } from "@/lib/db/queries/week"
import { runMenuBuild } from "@/lib/menu-build"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { requireOwner } from "@/lib/session"
import { WEEK_START_MESSAGES, validateWeekStart } from "@/lib/week-builder"

/**
 * "Armar menú de la semana" or "Repetir el menú de la semana pasada" from Mi semana:
 * closes the current week and creates the next one with its pending dishes first.
 * A new menu is built with AI; a repeated one is not, and what did not fit stays to change.
 */
export async function startNextWeek(
  input: StartWeekInput & { repeat: boolean },
): Promise<{ error: string; nobody?: boolean } | void> {
  const { householdId } = await requireOwner()
  const now = new Date()
  const guests = Object.fromEntries(Object.entries(input.guests ?? {}).filter(([, n]) => n !== 0))
  const previousId = await findActiveWeekId(householdId)
  if (!previousId) redirect("/onboarding/start")
  // The next week starts the day after the current one ends, so no day is left out of Mi semana.
  const { week: current } = await loadWeekState(previousId)
  const invalid = validateWeekStart({ ...input, guests, today: todayInChile(now), earliest: addDays(current.start, 7) })
  if (invalid) return { error: invalid }

  let result
  try {
    result = await createWeek({
      householdId,
      start: input.start,
      maxRepeats: input.maxRepeats,
      guests,
      now,
      previous: { weekId: previousId, repeat: input.repeat },
    })
  } catch (error) {
    console.error("Next week failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  if ("error" in result) {
    if (result.error === "nobody") return { error: WEEK_START_MESSAGES.nobody, nobody: true }
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  if (input.repeat) redirect("/week/menu?repeated=1")
  try {
    await runMenuBuild(householdId, result.weekId)
  } catch (error) {
    console.error("Menu build failed", error)
  }
  redirect("/week/menu")
}
