import { getEntry } from "@/lib/catalog"
import { mealKey, normalizeDishName, validateMenu } from "@/lib/menu-validate"
import type { Dish, PlannedMeal } from "@/lib/types"

export type RecipeOption = {
  recipe: Dish & { id: string }
  /** Ingredient codes (not staples) with something left at home. */
  inHome: string[]
  /** Ingredient codes (not staples) that would have to be bought. */
  toBuy: string[]
  /** Meals of the week that already have this dish. */
  timesInMenu: number
}

/**
 * Recipes of the household that pass rules 1 to 5 in this meal (Cambiar plato), with
 * the most ingredients at home first. `others` are the week's other meals (their dishes
 * count for repeats) and `pantry` is what is left at home after them.
 */
export function recipeOptions(
  meal: PlannedMeal,
  recipes: (Dish & { id: string })[],
  others: PlannedMeal[],
  pantry: Map<string, number>,
  maxRepeats: number,
): RecipeOption[] {
  const fixed = others.flatMap((m) => (m.dish && m.state !== "moved" ? [m.dish] : []))
  const request = {
    key: mealKey(meal),
    date: meal.date,
    meal: meal.meal,
    cookTime: meal.cookTime,
    attendees: meal.attendees,
  }
  const current = meal.dish ? normalizeDishName(meal.dish.name) : null

  const options: RecipeOption[] = []
  for (const recipe of recipes) {
    const name = normalizeDishName(recipe.name)
    if (recipe.id === meal.recipeId || name === current) continue
    const { errors } = validateMenu([request], { meals: [{ date: meal.date, meal: meal.meal, dish: recipe }] }, {
      maxRepeats,
      fixed,
    })
    if (errors.size > 0) continue

    const codes = [...new Set(recipe.ingredients.map((i) => i.code))].filter((code) => !getEntry(code)?.staple)
    options.push({
      recipe,
      inHome: codes.filter((code) => (pantry.get(code) ?? 0) >= 1),
      toBuy: codes.filter((code) => (pantry.get(code) ?? 0) < 1),
      timesInMenu: fixed.filter((d) => normalizeDishName(d.name) === name).length,
    })
  }
  return options.sort((a, b) => b.inHome.length - a.inHome.length || a.toBuy.length - b.toBuy.length)
}
