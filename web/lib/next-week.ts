import { weekdayOf } from "@/lib/dates"
import { mealKey, validateMenu } from "@/lib/menu-validate"
import { canHost } from "@/lib/reschedule"
import type { Dish, PlannedMeal } from "@/lib/types"

type NewMeal = Omit<PlannedMeal, "id">

/**
 * Pending dishes of the last week go first (design §5.7): each one takes the first
 * meal of the new week, in order, that has no dish yet and can host it. Their
 * ingredients are already at home, so the list counts them from the pantry.
 */
export function carryPending(previous: PlannedMeal[], next: NewMeal[]): NewMeal[] {
  const meals = next.map((m) => ({ ...m }))
  const pending = previous.filter((m) => m.state === "pending" && m.dish)
  for (const p of pending) {
    const host = meals.find((m) => !m.dish && canHost({ ...m, id: "" }, p.dish!))
    if (!host) continue
    host.dish = p.dish
    host.recipeId = p.recipeId
    host.carriedFromMealId = p.id
  }
  return meals
}

/**
 * "Repetir el menú de la semana pasada": the same dish on the same weekday and meal.
 * A dish that no longer passes the meal's rules (who eats, cook time, repeats) is
 * left out, so that meal stays without a dish to change. Carried dishes stay.
 */
export function repeatLastWeek(previous: PlannedMeal[], next: NewMeal[], maxRepeats: number): NewMeal[] {
  const meals = next.map((m) => ({ ...m }))
  const fixed: Dish[] = meals.flatMap((m) => (m.dish ? [m.dish] : []))
  for (const m of meals) {
    if (m.dish) continue
    // A pending dish is carried on its own (carryPending), so only planned meals are copied.
    const source = previous.find(
      (p) => p.dish && p.state === "planned" && p.meal === m.meal && weekdayOf(p.date) === weekdayOf(m.date),
    )
    if (!source?.dish) continue
    const request = { key: mealKey(m), date: m.date, meal: m.meal, cookTime: m.cookTime, attendees: m.attendees }
    const { accepted } = validateMenu([request], { meals: [{ date: m.date, meal: m.meal, dish: source.dish }] }, {
      maxRepeats,
      fixed,
    })
    if (!accepted.has(request.key)) continue
    m.dish = source.dish
    m.recipeId = source.recipeId
    fixed.push(source.dish)
  }
  return meals
}
