import { asc, eq, inArray } from "drizzle-orm"

import { db } from "@/lib/db"
import { household, person, routineAttendance, routineSlot } from "@/lib/db/schema"
import type { Restriction } from "@/lib/types"
import { type PersonSnapshot, type RoutineSlot, fullRoutine } from "@/lib/week-builder"

/** The household's people, in their order, as the menu sees them. */
export async function loadPeople(householdId: string): Promise<PersonSnapshot[]> {
  const rows = await db
    .select()
    .from(person)
    .where(eq(person.householdId, householdId))
    .orderBy(asc(person.position))
  return rows.map((p) => ({
    personId: p.id,
    alias: p.alias,
    factor: p.portionFactor,
    restrictions: p.restrictions as Restriction[],
    excludedCodes: p.excludedCodes,
  }))
}

/** The saved routine, or null before step 2 is done. */
export async function loadRoutine(householdId: string, personIds: string[]): Promise<RoutineSlot[] | null> {
  const [slots, attendance] = await Promise.all([
    db.select().from(routineSlot).where(eq(routineSlot.householdId, householdId)),
    personIds.length > 0
      ? db.select().from(routineAttendance).where(inArray(routineAttendance.personId, personIds))
      : Promise.resolve([]),
  ])
  if (slots.length === 0) return null

  const routine = fullRoutine([])
  for (const slot of routine) {
    const saved = slots.find((s) => s.weekday === slot.weekday && s.meal === slot.meal)
    if (saved) slot.cookTime = saved.cookTime
    slot.personIds = attendance
      .filter((a) => a.weekday === slot.weekday && a.meal === slot.meal)
      .map((a) => a.personId)
  }
  return routine
}

/** Replaces the routine (14 slots and who eats at home) in one batch. */
export async function saveRoutine(householdId: string, routine: RoutineSlot[], personIds: string[]) {
  const allowed = new Set(personIds)
  const attendance = routine.flatMap((s) =>
    s.personIds
      .filter((id) => allowed.has(id))
      .map((personId) => ({ personId, weekday: s.weekday, meal: s.meal })),
  )
  await db.batch([
    db.delete(routineSlot).where(eq(routineSlot.householdId, householdId)),
    ...(personIds.length > 0
      ? [db.delete(routineAttendance).where(inArray(routineAttendance.personId, personIds))]
      : []),
    db.insert(routineSlot).values(
      routine.map((s) => ({ householdId, weekday: s.weekday, meal: s.meal, cookTime: s.cookTime })),
    ),
    ...(attendance.length > 0 ? [db.insert(routineAttendance).values(attendance)] : []),
  ])
}

export async function loadMaxRepeats(householdId: string): Promise<number> {
  const [row] = await db
    .select({ maxRepeats: household.maxRepeats })
    .from(household)
    .where(eq(household.id, householdId))
  return row?.maxRepeats ?? 2
}
