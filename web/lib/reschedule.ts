import { isMealPast } from "@/lib/dates"
import { COOK_TIME_MINUTES, dishConflicts } from "@/lib/restrictions"
import type { Dish, PlannedMeal } from "@/lib/types"
import { MEALS } from "@/lib/week-builder"

/** Somebody eats there, the dish fits the cook time and nobody who eats there clashes with it (rule 2). */
export function canHost(target: PlannedMeal, dish: Dish): boolean {
  const eaters = target.attendees.filter((a) => !a.ateOut)
  if (eaters.length === 0 && target.guests === 0) return false
  const limit = COOK_TIME_MINUTES[target.cookTime]
  if (limit !== null && dish.minutes > limit) return false
  return eaters.every((a) => dishConflicts(dish, a).length === 0)
}

function chronological(a: PlannedMeal, b: PlannedMeal): number {
  return a.date.localeCompare(b.date) || MEALS.indexOf(a.meal) - MEALS.indexOf(b.meal)
}

function isAfter(meal: PlannedMeal, other: PlannedMeal): boolean {
  return chronological(meal, other) > 0
}

/** Planned meals after `from` that have not passed and can host the dish, in order. */
function hosts(meals: PlannedMeal[], from: PlannedMeal, dish: Dish, now: Date): PlannedMeal[] {
  return meals
    .filter((m) => m.state === "planned" && isAfter(m, from) && !isMealPast(m, now) && canHost(m, dish))
    .sort(chronological)
}

/** Where a pending dish can go: later meals of the week, still ahead, that can host it. */
export function moveOptions(pending: PlannedMeal, meals: PlannedMeal[], now: Date): PlannedMeal[] {
  if (!pending.dish) return []
  return hosts(meals, pending, pending.dish, now)
}

/**
 * Moves the pending dish to the target meal (design §5.7). The dish already in the
 * target moves to the first later meal that can host it, which passes its own dish on
 * the same way. A dish with no room left goes to next week. The pending meal stays
 * "moved" and without a dish.
 */
export function applyMove(
  meals: PlannedMeal[],
  pendingId: string,
  targetId: string,
  now: Date,
): { meals: PlannedMeal[]; toNextWeek: Dish[] } {
  const after = meals.map((m) => ({ ...m }))
  const pending = after.find((m) => m.id === pendingId)
  let target = after.find((m) => m.id === targetId)
  if (!pending?.dish || !target) return { meals: after, toNextWeek: [] }

  type Placed = { dish: Dish; recipeId: string | null }
  let moving: Placed = { dish: pending.dish, recipeId: pending.recipeId }
  pending.state = "moved"
  pending.dish = null
  pending.recipeId = null

  const toNextWeek: Dish[] = []
  while (target) {
    const displaced: Placed | null = target.dish ? { dish: target.dish, recipeId: target.recipeId } : null
    target.dish = moving.dish
    target.recipeId = moving.recipeId
    if (!displaced) break
    moving = displaced
    const from: PlannedMeal = target
    target = hosts(after, from, displaced.dish, now)[0]
    if (!target) toNextWeek.push(displaced.dish)
  }
  return { meals: after, toNextWeek }
}

export const MOVE_MESSAGES = {
  stale: "Alguien cambió la semana mientras la editabas. Revisa cómo quedó y vuelve a intentarlo.",
  noTarget: "Elige a qué comida corres el plato para continuar.",
} as const

/** The week changed between opening a screen and confirming (design §5.10). */
export class StaleWeekError extends Error {
  constructor() {
    super("The week changed since it was read")
    this.name = "StaleWeekError"
  }
}
