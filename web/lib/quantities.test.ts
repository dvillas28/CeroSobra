import { describe, expect, it } from "vitest"

import { mealNeeds, mealServings } from "@/lib/quantities"
import type { Attendee, PlannedMeal } from "@/lib/types"

function attendee(personId: string, factor: number, ateOut = false): Attendee {
  return { personId, alias: personId, factor, restrictions: [], excludedCodes: [], ateOut }
}

function meal(overrides: Partial<PlannedMeal> = {}): PlannedMeal {
  return {
    id: "m1",
    date: "2026-12-01",
    meal: "dinner",
    cookTime: "normal",
    guests: 1,
    attendees: [attendee("a", 1.0), attendee("b", 0.6), attendee("c", 1.25)],
    dish: { name: "Arroz con pollo", minutes: 40, ingredients: [{ code: "arroz", qty: 80 }] },
    recipeId: "r1",
    state: "planned",
    carriedFromMealId: null,
    ...overrides,
  }
}

describe("mealServings", () => {
  it("adds every attendee factor and one per guest", () => {
    expect(mealServings(meal(), false)).toBeCloseTo(3.85)
  })

  it("leaves out whoever ate out while no purchase covers the meal", () => {
    const m = meal({ attendees: [attendee("a", 1.0), attendee("b", 0.6), attendee("c", 1.25, true)] })
    expect(mealServings(m, false)).toBeCloseTo(2.6)
  })

  it("keeps the full planned portion once a purchase covers the meal", () => {
    const m = meal({ attendees: [attendee("a", 1.0), attendee("b", 0.6), attendee("c", 1.25, true)] })
    expect(mealServings(m, true)).toBeCloseTo(3.85)
  })
})

describe("mealNeeds", () => {
  it("multiplies each ingredient by the servings", () => {
    const needs = mealNeeds(meal(), false)
    expect(needs.get("arroz")).toBeCloseTo(308)
  })

  it("is empty for a meal without a dish", () => {
    expect(mealNeeds(meal({ dish: null }), false).size).toBe(0)
  })
})
