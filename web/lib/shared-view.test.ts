import { describe, expect, it } from "vitest"

import { toSharedMeals } from "@/lib/shared-view"
import type { PlannedMeal } from "@/lib/types"

const meal: PlannedMeal = {
  id: "m1",
  date: "2026-11-30",
  meal: "dinner",
  cookTime: "normal",
  guests: 1,
  dish: { name: "Charquicán", minutes: 40, ingredients: [{ code: "papa", qty: 200 }] },
  recipeId: "r1",
  state: "planned",
  carriedFromMealId: null,
  attendees: [
    { personId: "p1", alias: "Cami", factor: 1.3, restrictions: ["vegetarian"], excludedCodes: ["x"], ateOut: false },
    { personId: "p2", alias: "Flo", factor: 0.6, restrictions: [], excludedCodes: [], ateOut: true },
  ],
}

describe("toSharedMeals", () => {
  it("keeps only the alias, the id and the ate-out mark of each attendee", () => {
    const [shared] = toSharedMeals([meal])
    for (const a of shared.attendees) expect(Object.keys(a).sort()).toEqual(["alias", "ateOut", "personId"])
    expect(shared.attendees).toEqual([
      { personId: "p1", alias: "Cami", ateOut: false },
      { personId: "p2", alias: "Flo", ateOut: true },
    ])
  })

  it("keeps the dish and the rest of the meal", () => {
    const [shared] = toSharedMeals([meal])
    expect(shared.dish).toEqual(meal.dish)
    expect(shared.guests).toBe(1)
    expect(JSON.stringify(shared)).not.toMatch(/factor|restrictions|excludedCodes/)
  })
})
