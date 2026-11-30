import { describe, expect, it } from "vitest"

import { computePantry, isCovered, leftoversAfterWeek, pantryForLatestWeek, type PantryWeek } from "@/lib/pantry"
import type { Ingredient, PlannedMeal } from "@/lib/types"

// 09:00 in Chile on Monday 21 Dec 2026 (UTC-3): three weeks after the first one.
const NOW = new Date("2026-12-21T12:00:00Z")

function meal(id: string, date: string, ingredients: Ingredient[], overrides: Partial<PlannedMeal> = {}): PlannedMeal {
  return {
    id,
    date,
    meal: "dinner",
    cookTime: "normal",
    guests: 1,
    attendees: [
      { personId: "a", alias: "A", factor: 1.0, restrictions: [], excludedCodes: [], ateOut: false },
      { personId: "b", alias: "B", factor: 0.6, restrictions: [], excludedCodes: [], ateOut: false },
      { personId: "c", alias: "C", factor: 1.25, restrictions: [], excludedCodes: [], ateOut: false },
    ],
    dish: { name: `Plato ${id}`, minutes: 30, ingredients },
    recipeId: `r-${id}`,
    state: "planned",
    carriedFromMealId: null,
    ...overrides,
  }
}

function buy(code: string, qty: number, mealIds: string[] = []) {
  return { items: [{ code, sku: `sku-${code}`, qty }], mealIds }
}

// 3.85 servings × 160 g = 616 g of rice.
const riceMeal = meal("m1", "2026-11-30", [{ code: "arroz", qty: 160 }])

describe("computePantry", () => {
  it("adds purchases and subtracts the meals already cooked", () => {
    const weeks: PantryWeek[] = [{ start: "2026-11-30", purchases: [buy("arroz", 1, ["m1"])], meals: [riceMeal] }]
    expect(computePantry(weeks, NOW).get("arroz")).toBe(384)
  })

  it("carries what is not perishable to the following weeks", () => {
    const weeks: PantryWeek[] = [
      { start: "2026-11-30", purchases: [buy("arroz", 1, ["m1"])], meals: [riceMeal] },
      { start: "2026-12-07", purchases: [], meals: [] },
      { start: "2026-12-14", purchases: [], meals: [] },
    ]
    expect(computePantry(weeks, NOW).get("arroz")).toBe(384)
  })

  it("keeps a perishable only for the week after it was bought", () => {
    // 3.85 servings × 78 g ≈ 300 g of tomato.
    const tomatoMeal = meal("t1", "2026-11-30", [{ code: "tomate", qty: 300 / 3.85 }])
    const week1: PantryWeek = { start: "2026-11-30", purchases: [buy("tomate", 1, ["t1"])], meals: [tomatoMeal] }
    const week2: PantryWeek = { start: "2026-12-07", purchases: [], meals: [] }
    const week3: PantryWeek = { start: "2026-12-14", purchases: [], meals: [] }
    expect(computePantry([week1, week2], NOW).get("tomate")).toBe(700)
    expect(computePantry([week1, week2, week3], NOW).get("tomate")).toBe(0)
  })

  it("does not subtract a meal that has not happened yet", () => {
    const ahead = meal("m9", "2026-12-25", [{ code: "arroz", qty: 160 }])
    const weeks: PantryWeek[] = [{ start: "2026-12-21", purchases: [buy("arroz", 1, ["m9"])], meals: [ahead] }]
    expect(computePantry(weeks, NOW).get("arroz")).toBe(1000)
  })

  it("does not subtract pending or moved meals", () => {
    const pending = meal("p1", "2026-11-30", [{ code: "arroz", qty: 160 }], { state: "pending" })
    const moved = meal("p2", "2026-12-01", [{ code: "arroz", qty: 160 }], { state: "moved", dish: null })
    const weeks: PantryWeek[] = [
      { start: "2026-11-30", purchases: [buy("arroz", 1, ["p1", "p2"])], meals: [pending, moved] },
    ]
    expect(computePantry(weeks, NOW).get("arroz")).toBe(1000)
  })

  it("never goes below zero", () => {
    const weeks: PantryWeek[] = [{ start: "2026-11-30", purchases: [], meals: [riceMeal] }]
    expect(computePantry(weeks, NOW).get("arroz") ?? 0).toBe(0)
  })

  it("ignores meals of a closed week that fall inside the next week", () => {
    const overlapping = meal("o1", "2026-12-08", [{ code: "arroz", qty: 160 }])
    const weeks: PantryWeek[] = [
      { start: "2026-12-02", purchases: [buy("arroz", 1, ["o1"])], meals: [overlapping] },
      { start: "2026-12-07", purchases: [], meals: [] },
    ]
    expect(computePantry(weeks, NOW).get("arroz")).toBe(1000)
  })
})

describe("isCovered", () => {
  it("is true when a purchase of the week was built with the meal", () => {
    const week: PantryWeek = { start: "2026-11-30", purchases: [buy("arroz", 1, ["m1"])], meals: [riceMeal] }
    expect(isCovered(riceMeal, week)).toBe(true)
    expect(isCovered({ ...riceMeal, id: "other" }, week)).toBe(false)
  })
})

describe("leftoversAfterWeek", () => {
  it("subtracts what the meals still ahead need", () => {
    const ahead = meal("m9", "2026-12-25", [{ code: "arroz", qty: 160 }])
    const left = leftoversAfterWeek(new Map([["arroz", 1000]]), [ahead], NOW, () => true)
    expect(left.get("arroz")).toBe(384)
  })

  it("ignores past meals and meals without a dish", () => {
    const past = meal("m1", "2026-12-20", [{ code: "arroz", qty: 160 }])
    const empty = meal("m2", "2026-12-25", [], { dish: null })
    const left = leftoversAfterWeek(new Map([["arroz", 1000]]), [past, empty], NOW, () => true)
    expect(left.get("arroz")).toBe(1000)
  })
})

describe("pantryForLatestWeek", () => {
  it("subtracts what the last week still has to cook before the new one starts", () => {
    // Monday 30 Nov, 09:00 in Chile: the first week's dinner is still ahead.
    const now = new Date("2026-11-30T12:00:00Z")
    const dinner = meal("d1", "2026-12-01", [{ code: "arroz", qty: 160 }])
    const weeks: PantryWeek[] = [
      { start: "2026-11-30", purchases: [buy("arroz", 1, ["d1"])], meals: [dinner] },
      { start: "2026-12-07", purchases: [], meals: [] },
    ]
    expect(computePantry(weeks, now).get("arroz")).toBe(1000)
    expect(pantryForLatestWeek(weeks, now).get("arroz")).toBe(384)
  })
})
