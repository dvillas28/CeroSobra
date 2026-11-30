"use server"

import { redirect } from "next/navigation"

import { todayInChile } from "@/lib/dates"
import { createWeek } from "@/lib/db/queries/week"
import { runMenuBuild } from "@/lib/menu-build"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { requireOwner } from "@/lib/session"
import { WEEK_START_MESSAGES, validateWeekStart } from "@/lib/week-builder"

export type StartWeekInput = { start: string; maxRepeats: number; guests: Record<string, number> }

/** Creates the week from the routine, builds its menu with AI and goes to the menu. */
export async function startWeek(input: StartWeekInput): Promise<{ error: string; nobody?: boolean } | void> {
  const { householdId } = await requireOwner()
  const now = new Date()
  const guests = Object.fromEntries(Object.entries(input.guests ?? {}).filter(([, n]) => n !== 0))
  const invalid = validateWeekStart({ ...input, guests, today: todayInChile(now) })
  if (invalid) return { error: invalid }

  let result
  try {
    result = await createWeek({ householdId, start: input.start, maxRepeats: input.maxRepeats, guests, now })
  } catch {
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  if ("error" in result) {
    if (result.error === "nobody") return { error: WEEK_START_MESSAGES.nobody, nobody: true }
    redirect("/week/menu")
  }
  try {
    await runMenuBuild(householdId, result.weekId)
  } catch (error) {
    // The week exists; the menu page explains what is missing and offers to retry.
    console.error("Menu build failed", error)
  }
  redirect("/week/menu")
}
