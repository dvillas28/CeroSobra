import { CATEGORIES, getEntry } from "@/lib/catalog"
import { isMealPast } from "@/lib/dates"
import { mealNeeds, roundQty } from "@/lib/quantities"
import type { CatalogEntry, Category, PlannedMeal, Slot } from "@/lib/types"

export type ListItem = {
  code: string
  entry: CatalogEntry
  /** What the meals need, in the entry's unit. */
  needed: number
  /** What is already at home and counts against `needed`. */
  inHome: number
  packages: number
  /** What is left over from the packages after the meals. */
  leftover: number
  destinations: Slot[]
  alreadyHave: boolean
}

export type CartLine = { sku: string; qty: number; code: string }

export type ShoppingList = {
  toBuy: { category: Category; items: ListItem[] }[]
  staples: ListItem[]
  /** Products of carried (pending) meals: already at home, never in the cart. */
  pending: ListItem[]
  cart: CartLine[]
}

type Need = { needed: number; destinations: Slot[] }

/**
 * Adds each meal's needs per product code, keeping the meals in the given order. Only
 * who eats at home counts: the list says what to buy, and what was already bought is
 * in the pantry, so whoever ate out needs nothing (even if a purchase covers the meal).
 */
function collectNeeds(meals: PlannedMeal[]): Map<string, Need> {
  const needs = new Map<string, Need>()
  for (const meal of meals) {
    for (const [code, qty] of mealNeeds(meal, false)) {
      const need = needs.get(code) ?? { needed: 0, destinations: [] }
      need.needed += qty
      need.destinations.push({ date: meal.date, meal: meal.meal })
      needs.set(code, need)
    }
  }
  return needs
}

/**
 * The week's shopping list (SPEC.md §6, rule 6: every product says which meals it is for).
 * Only meals still ahead with a dish and state "planned" count. Carried meals use what is
 * at home first; the rest of the pantry is subtracted before counting packages.
 */
export function buildShoppingList(input: {
  meals: PlannedMeal[]
  now: Date
  alreadyHave: Set<string>
  pantry: Map<string, number>
}): ShoppingList {
  const ahead = input.meals.filter((m) => m.dish && m.state === "planned" && !isMealPast(m, input.now))
  const carried = ahead.filter((m) => m.carriedFromMealId)
  const regular = ahead.filter((m) => !m.carriedFromMealId)

  const pantry = new Map(input.pantry)
  const pending: ListItem[] = []
  for (const [code, need] of collectNeeds(carried)) {
    const entry = getEntry(code)
    if (!entry) continue
    const available = pantry.get(code) ?? 0
    pantry.set(code, Math.max(0, available - need.needed))
    pending.push({
      code,
      entry,
      needed: roundQty(need.needed),
      inHome: roundQty(Math.min(available, need.needed)),
      packages: 0,
      leftover: 0,
      destinations: need.destinations,
      alreadyHave: false,
    })
  }

  const items: ListItem[] = []
  for (const [code, need] of collectNeeds(regular)) {
    const entry = getEntry(code)
    if (!entry) continue
    const needed = roundQty(need.needed)
    const inHome = roundQty(pantry.get(code) ?? 0)
    const missing = roundQty(Math.max(0, needed - inHome))
    const packages = Math.ceil(missing / entry.packageSize)
    items.push({
      code,
      entry,
      needed,
      inHome,
      packages,
      leftover: roundQty(packages * entry.packageSize - missing),
      destinations: need.destinations,
      alreadyHave: input.alreadyHave.has(code),
    })
  }

  const byName = (a: ListItem, b: ListItem) => a.entry.ingredient.localeCompare(b.entry.ingredient, "es")
  const staples = items.filter((i) => i.entry.staple).sort(byName)
  const toBuy = CATEGORIES.map((category) => ({
    category,
    items: items.filter((i) => !i.entry.staple && i.entry.category === category).sort(byName),
  })).filter((g) => g.items.length > 0)

  const cart = [...toBuy.flatMap((g) => g.items), ...staples]
    .filter((i) => !i.alreadyHave && i.packages > 0)
    .map((i) => ({ sku: i.entry.sku, qty: i.packages, code: i.code }))

  return { toBuy, staples, pending: pending.sort(byName), cart }
}

/**
 * Why the cart is empty: "in-home" when what is not marked is already covered by
 * what is at home (usually after buying), "marked" when the person marked it all.
 */
export function emptyCartReason(list: ShoppingList): "in-home" | "marked" {
  const items = [...list.toBuy.flatMap((g) => g.items), ...list.staples]
  return items.some((i) => !i.alreadyHave) ? "in-home" : "marked"
}
