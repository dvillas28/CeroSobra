import type { PlannedMeal } from "@/lib/types"

/** What a shared link may know about who eats: no portion, restrictions or body data (rule 8). */
export type SharedAttendee = { personId: string; alias: string; ateOut: boolean }

export type SharedMeal<M extends PlannedMeal = PlannedMeal> = Omit<M, "attendees"> & {
  attendees: SharedAttendee[]
}

export function toSharedAttendees(attendees: SharedAttendee[]): SharedAttendee[] {
  return attendees.map(({ personId, alias, ateOut }) => ({ personId, alias, ateOut }))
}

/** The meals as the shared view shows them: attendees with only alias, id and the ate-out mark. */
export function toSharedMeals<M extends PlannedMeal>(meals: M[]): SharedMeal<M>[] {
  return meals.map((m) => ({ ...m, attendees: toSharedAttendees(m.attendees) }))
}
