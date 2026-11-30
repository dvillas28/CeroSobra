import type { PlannedMeal } from "@/lib/types"

/** Rounds away float noise (80 × 3.85 = 308.00000000000006) to hundredths. */
export function roundQty(n: number): number {
  return Math.round(n * 100) / 100
}

/**
 * Portions a meal is cooked for, as a sum of portion factors (each guest is 1.0).
 * While no purchase covers the meal, whoever ate out is left out; once one does,
 * the full planned portion counts (SPEC.md §5.6: the extra portion is not reassigned).
 */
export function mealServings(meal: PlannedMeal, covered: boolean): number {
  const people = meal.attendees
    .filter((a) => covered || !a.ateOut)
    .reduce((sum, a) => sum + a.factor, 0)
  return people + meal.guests
}

/** Quantity per product code for one meal, in each catalog entry's unit. */
export function mealNeeds(meal: PlannedMeal, covered: boolean): Map<string, number> {
  const needs = new Map<string, number>()
  if (!meal.dish) return needs
  const servings = mealServings(meal, covered)
  for (const { code, qty } of meal.dish.ingredients) {
    needs.set(code, (needs.get(code) ?? 0) + qty * servings)
  }
  return needs
}
