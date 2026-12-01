import type { Attendee, MealState, PlannedMeal } from "@/lib/types"

export const ATE_OUT_MESSAGES = {
  nobody: "Marca al menos a una persona para continuar.",
} as const

export function validateAteOut(personIds: string[]): string | null {
  return personIds.length === 0 ? ATE_OUT_MESSAGES.nobody : null
}

/**
 * Marks who ate out (design §5.7). `personIds` is everyone who ate out after the change.
 * If nobody is left to eat (no people, no guests): after buying, the dish stays pending
 * and keeps its ingredients at home; before buying, the meal loses its dish, because
 * nothing was bought for it. If somebody still eats, the dish is cooked anyway.
 */
export function applyAteOut(
  meal: PlannedMeal,
  personIds: string[],
  covered: boolean,
): { attendees: Attendee[]; state: MealState; clearDish: boolean } {
  const out = new Set(personIds)
  const attendees = meal.attendees.map((a) => ({ ...a, ateOut: out.has(a.personId) }))
  const nobodyLeft = attendees.every((a) => a.ateOut) && meal.guests === 0
  if (!nobodyLeft) return { attendees, state: "planned", clearDish: false }
  return covered
    ? { attendees, state: "pending", clearDish: false }
    : { attendees, state: "planned", clearDish: true }
}
