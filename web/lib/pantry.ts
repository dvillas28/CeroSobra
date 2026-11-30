import { getEntry } from "@/lib/catalog"
import { isMealPast } from "@/lib/dates"
import type { PurchaseItem } from "@/lib/purchases"
import { mealNeeds, roundQty } from "@/lib/quantities"
import type { PlannedMeal } from "@/lib/types"

export type PantryPurchase = { items: PurchaseItem[]; mealIds: string[] }

/** One week of the household, as the pantry sees it. start is YYYY-MM-DD. */
export type PantryWeek = { start: string; purchases: PantryPurchase[]; meals: PlannedMeal[] }

/** A purchase of the week was built while this meal had its dish. */
export function isCovered(meal: Pick<PlannedMeal, "id">, week: PantryWeek): boolean {
  return week.purchases.some((p) => p.mealIds.includes(meal.id))
}

/**
 * What is at home now, per product code and in the catalog unit (design §5.7).
 * Weeks go in order: purchases add packages, cooked meals (past, still "planned",
 * with a dish) subtract what they used, and nothing goes below 0. "Ya lo tengo"
 * adds nothing, because the person does not say how much they have.
 * A perishable product lasts one week: what was bought in a week can carry to the
 * next one, but not further. Meals of a closed week that fall on or after the next
 * week's start were never cooked in that week, so they do not count.
 */
export function computePantry(weeks: PantryWeek[], now: Date): Map<string, number> {
  const ordered = [...weeks].sort((a, b) => a.start.localeCompare(b.start))
  const stock = new Map<string, number>()
  let boughtLastWeek = new Map<string, number>()

  ordered.forEach((week, i) => {
    for (const [code, qty] of stock) {
      if (getEntry(code)?.perishable) stock.set(code, Math.min(qty, boughtLastWeek.get(code) ?? 0))
    }

    const bought = new Map<string, number>()
    for (const purchase of week.purchases) {
      for (const { code, qty } of purchase.items) {
        const entry = getEntry(code)
        if (!entry) continue
        bought.set(code, (bought.get(code) ?? 0) + qty * entry.packageSize)
      }
    }
    for (const [code, qty] of bought) stock.set(code, (stock.get(code) ?? 0) + qty)

    const nextStart = ordered[i + 1]?.start
    const cooked = week.meals.filter(
      (m) => m.dish && m.state === "planned" && isMealPast(m, now) && (!nextStart || m.date < nextStart),
    )
    for (const meal of cooked) {
      for (const [code, qty] of mealNeeds(meal, isCovered(meal, week))) {
        stock.set(code, Math.max(0, (stock.get(code) ?? 0) - qty))
      }
    }

    boughtLastWeek = bought
  })

  for (const [code, qty] of stock) stock.set(code, roundQty(qty))
  return stock
}

/**
 * What is at home for the latest week: the pantry now, minus what the meals of earlier
 * weeks still ahead will use before that week starts (they are cooked from the same
 * packages). This is what the list, the menu and Mi semana count on.
 */
export function pantryForLatestWeek(weeks: PantryWeek[], now: Date): Map<string, number> {
  const ordered = [...weeks].sort((a, b) => a.start.localeCompare(b.start))
  const latest = ordered.at(-1)
  const stock = computePantry(ordered, now)
  if (!latest) return stock
  for (const week of ordered.slice(0, -1)) {
    const ahead = week.meals.filter((m) => m.date < latest.start)
    for (const [code, qty] of leftoversAfterWeek(stock, ahead, now, (id) => isCovered({ id }, week))) {
      stock.set(code, qty)
    }
  }
  return stock
}

/**
 * What will be left at home after the meals still ahead this week (Mi semana › En casa):
 * the pantry minus what the planned meals with a dish still need.
 */
export function leftoversAfterWeek(
  pantry: Map<string, number>,
  meals: PlannedMeal[],
  now: Date,
  covered: (mealId: string) => boolean,
): Map<string, number> {
  const left = new Map(pantry)
  for (const meal of meals) {
    if (!meal.dish || meal.state !== "planned" || isMealPast(meal, now)) continue
    for (const [code, qty] of mealNeeds(meal, covered(meal.id))) {
      left.set(code, roundQty(Math.max(0, (left.get(code) ?? 0) - qty)))
    }
  }
  return left
}

/** The pantry as a short list for the menu prompt and Mi semana: only what is left. */
export function pantryLeftovers(pantry: Map<string, number>): { code: string; qty: number }[] {
  return [...pantry]
    .filter(([code, qty]) => qty >= 1 && getEntry(code) && !getEntry(code)?.staple)
    .map(([code, qty]) => ({ code, qty }))
}
