import { getEntry } from "@/lib/catalog"
import type { MenuResponse } from "@/lib/menu-schema"
import { portionRange } from "@/lib/ranges"
import { COOK_TIME_MINUTES, dishConflicts } from "@/lib/restrictions"
import { normalizeText } from "@/lib/text"
import type { Attendee, CookTime, Dish, Slot } from "@/lib/types"

export type MealRequest = Slot & {
  /** `${date}:${meal}` */
  key: string
  cookTime: CookTime
  attendees: Attendee[]
}

/** detail is in English: it goes back to the model on a retry. */
export type ValidationError = { rule: 1 | 2 | 3 | 4 | 5; detail: string }

export function mealKey(slot: Slot): string {
  return `${slot.date}:${slot.meal}`
}

export function normalizeDishName(name: string): string {
  return normalizeText(name)
}

/** The dish's ingredient codes, sorted: two dishes with the same name must match. */
export function ingredientSignature(dish: Dish): string {
  return [...new Set(dish.ingredients.map((i) => i.code))].sort().join(",")
}

/** Rules 1, 2, 3 and 5 of SPEC.md §6, for one meal. */
function checkDish(request: MealRequest, dish: Dish): ValidationError[] {
  const errors: ValidationError[] = []

  const unknown = dish.ingredients.filter((i) => !getEntry(i.code)).map((i) => i.code)
  if (unknown.length > 0) {
    errors.push({ rule: 1, detail: `unknown catalog codes: ${unknown.join(", ")}` })
  }

  for (const attendee of request.attendees) {
    if (attendee.ateOut) continue
    const conflicts = dishConflicts(dish, attendee)
    if (conflicts.length > 0) {
      errors.push({
        rule: 2,
        detail: `${attendee.alias} cannot eat: ${conflicts.join(", ")}`,
      })
    }
  }

  const limit = COOK_TIME_MINUTES[request.cookTime]
  if (!Number.isInteger(dish.minutes) || dish.minutes <= 0) {
    errors.push({ rule: 3, detail: "minutes must be a positive whole number" })
  } else if (limit !== null && dish.minutes > limit) {
    errors.push({ rule: 3, detail: `takes ${dish.minutes} min, the limit is ${limit} min` })
  }

  for (const { code, qty } of dish.ingredients) {
    const entry = getEntry(code)
    if (!entry) continue
    const [min, max] = portionRange(entry)
    if (!Number.isFinite(qty) || qty < min || qty > max) {
      errors.push({
        rule: 5,
        detail: `${code} qty ${qty} ${entry.unit} per portion is outside ${min}-${max} ${entry.unit}`,
      })
    }
  }

  return errors
}

/**
 * Applies rules 1 to 5 to the AI's answer. Meals are checked in request order;
 * repeats (rule 4) count the fixed dishes plus the meals accepted so far.
 * A name already used this week must keep the same ingredients, because the
 * recipe book stores one recipe per name.
 */
export function validateMenu(
  requests: MealRequest[],
  response: MenuResponse,
  opts: { maxRepeats: number; fixed: Dish[] },
): { accepted: Map<string, Dish>; errors: Map<string, ValidationError[]> } {
  const answers = new Map<string, Dish>()
  for (const meal of response.meals) {
    const key = mealKey(meal)
    if (!answers.has(key)) answers.set(key, meal.dish)
  }

  const repeats = new Map<string, number>()
  const recipes = new Map<string, string>()
  const count = (dish: Dish) => repeats.get(normalizeDishName(dish.name)) ?? 0
  const remember = (dish: Dish) => {
    const name = normalizeDishName(dish.name)
    repeats.set(name, count(dish) + 1)
    if (!recipes.has(name)) recipes.set(name, ingredientSignature(dish))
  }
  for (const dish of opts.fixed) remember(dish)

  const accepted = new Map<string, Dish>()
  const errors = new Map<string, ValidationError[]>()

  for (const request of requests) {
    const dish = answers.get(request.key)
    if (!dish) {
      errors.set(request.key, [{ rule: 1, detail: "missing meal" }])
      continue
    }
    const found = checkDish(request, dish)
    const known = recipes.get(normalizeDishName(dish.name))
    if (found.length === 0 && known !== undefined && known !== ingredientSignature(dish)) {
      found.push({
        rule: 4,
        detail: `"${dish.name}" is already in the week with other ingredients; reuse the same ingredients or choose another name`,
      })
    }
    if (found.length === 0 && count(dish) >= opts.maxRepeats) {
      found.push({
        rule: 4,
        detail: `"${dish.name}" already appears ${opts.maxRepeats} times this week`,
      })
    }
    if (found.length > 0) {
      errors.set(request.key, found)
    } else {
      accepted.set(request.key, dish)
      remember(dish)
    }
  }

  return { accepted, errors }
}
