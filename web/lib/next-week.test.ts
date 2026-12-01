import { describe, expect, it } from "vitest"

import { carryPending, repeatLastWeek } from "@/lib/next-week"
import type { Attendee, Dish, Meal, PlannedMeal } from "@/lib/types"

const cami: Attendee = { personId: "cami", alias: "Cami", factor: 1, restrictions: [], excludedCodes: [], ateOut: false }
const vegetarianCami: Attendee = { ...cami, restrictions: ["vegetarian"] }

const pasta: Dish = { name: "Tallarines boloñesa", minutes: 30, ingredients: [{ code: "carne-molida", qty: 120 }] }
const lentils: Dish = { name: "Lentejas", minutes: 40, ingredients: [{ code: "lentejas", qty: 80 }] }

function meal(id: string, date: string, slot: Meal, dish: Dish | null, overrides: Partial<PlannedMeal> = {}): PlannedMeal {
  return {
    id,
    date,
    meal: slot,
    cookTime: "normal",
    guests: 0,
    attendees: [cami],
    dish,
    recipeId: dish ? `r-${dish.name}` : null,
    state: "planned",
    carriedFromMealId: null,
    ...overrides,
  }
}

function next(date: string, slot: Meal, overrides: Partial<PlannedMeal> = {}): Omit<PlannedMeal, "id"> {
  const rest: Partial<PlannedMeal> = { ...meal("x", date, slot, null, overrides) }
  delete rest.id
  return rest as Omit<PlannedMeal, "id">
}

describe("carryPending", () => {
  it("puts a pending dish in the first meal that can host it", () => {
    const previous = [meal("p1", "2026-12-05", "dinner", pasta, { state: "pending" })]
    const meals = [next("2026-12-07", "lunch", { cookTime: "quick" }), next("2026-12-07", "dinner")]
    const result = carryPending(previous, meals)
    expect(result[0].dish).toBeNull()
    expect(result[1].dish?.name).toBe(pasta.name)
    expect(result[1].recipeId).toBe(`r-${pasta.name}`)
    expect(result[1].carriedFromMealId).toBe("p1")
  })

  it("ignores meals that are not pending", () => {
    const previous = [meal("p1", "2026-12-05", "dinner", pasta)]
    const result = carryPending(previous, [next("2026-12-07", "lunch")])
    expect(result[0].dish).toBeNull()
  })
})

describe("repeatLastWeek", () => {
  it("copies each dish to the same weekday and meal", () => {
    const previous = [meal("a", "2026-11-30", "lunch", lentils), meal("b", "2026-11-30", "dinner", pasta)]
    const result = repeatLastWeek(previous, [next("2026-12-07", "lunch"), next("2026-12-07", "dinner")], 2)
    expect(result.map((m) => m.dish?.name)).toEqual([lentils.name, pasta.name])
  })

  it("does not copy a dish that breaks a rule this week", () => {
    const previous = [meal("b", "2026-11-30", "dinner", pasta)]
    const result = repeatLastWeek(previous, [next("2026-12-07", "dinner", { attendees: [vegetarianCami] })], 2)
    expect(result[0].dish).toBeNull()
  })

  it("does not copy a pending dish as a planned one", () => {
    const previous = [meal("p1", "2026-11-30", "dinner", pasta, { state: "pending" })]
    const result = repeatLastWeek(previous, [next("2026-12-07", "dinner")], 2)
    expect(result[0].dish).toBeNull()
  })

  it("keeps a dish already carried from the last week", () => {
    const previous = [meal("a", "2026-11-30", "lunch", lentils)]
    const carried = { ...next("2026-12-07", "lunch"), dish: pasta, recipeId: "r-pasta", carriedFromMealId: "p1" }
    const result = repeatLastWeek(previous, [carried], 2)
    expect(result[0].dish?.name).toBe(pasta.name)
  })
})
