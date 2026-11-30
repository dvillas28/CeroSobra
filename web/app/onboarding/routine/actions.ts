"use server"

import { redirect } from "next/navigation"

import { loadPeople, saveRoutine } from "@/lib/db/queries/household"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { requireOwner } from "@/lib/session"
import type { CookTime } from "@/lib/types"
import { MEALS, type RoutineSlot } from "@/lib/week-builder"

const COOK_TIMES: CookTime[] = ["quick", "normal", "relaxed"]

/** Exactly one slot per weekday and meal, with known values. */
function isValidRoutine(routine: RoutineSlot[]): boolean {
  if (!Array.isArray(routine) || routine.length !== 14) return false
  const keys = new Set(routine.map((s) => `${s.weekday}:${s.meal}`))
  return (
    keys.size === 14 &&
    routine.every(
      (s) =>
        Number.isInteger(s.weekday) &&
        s.weekday >= 0 &&
        s.weekday <= 6 &&
        MEALS.includes(s.meal) &&
        COOK_TIMES.includes(s.cookTime) &&
        Array.isArray(s.personIds),
    )
  )
}

export async function saveRoutineAction(
  routine: RoutineSlot[],
  place: "onboarding" | "settings" = "onboarding",
): Promise<{ error: string } | void> {
  const { householdId } = await requireOwner()
  if (!isValidRoutine(routine)) return { error: PEOPLE_MESSAGES.unexpected }
  const people = await loadPeople(householdId)
  try {
    await saveRoutine(householdId, routine, people.map((p) => p.personId))
  } catch {
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  redirect(place === "settings" ? "/settings?saved=routine" : "/onboarding/start")
}
