import { describe, expect, it } from "vitest"

import { applyMove, canHost, moveOptions } from "@/lib/reschedule"
import type { Dish, Meal, PlannedMeal } from "@/lib/types"

// 09:00 in Chile on Wednesday 2 Dec 2026 (UTC-3).
const NOW = new Date("2026-12-02T12:00:00Z")

const pasta: Dish = { name: "Tallarines boloñesa", minutes: 30, ingredients: [{ code: "carne-molida", qty: 120 }] }
const tortilla: Dish = { name: "Tortilla de papas", minutes: 40, ingredients: [{ code: "papa", qty: 200 }] }
const lentils: Dish = { name: "Lentejas", minutes: 45, ingredients: [{ code: "lentejas", qty: 80 }] }

function meal(id: string, date: string, slot: Meal, dish: Dish | null, overrides: Partial<PlannedMeal> = {}): PlannedMeal {
  return {
    id,
    date,
    meal: slot,
    cookTime: "normal",
    guests: 0,
    attendees: [{ personId: "cami", alias: "Cami", factor: 1, restrictions: [], excludedCodes: [], ateOut: false }],
    dish,
    recipeId: dish ? `r-${dish.name}` : null,
    state: "planned",
    carriedFromMealId: null,
    ...overrides,
  }
}

const vegetarian = [{ personId: "flo", alias: "Flo", factor: 1, restrictions: ["vegetarian" as const], excludedCodes: [], ateOut: false }]

describe("canHost", () => {
  it("checks the cook time and who eats", () => {
    expect(canHost(meal("a", "2026-12-03", "lunch", null), pasta)).toBe(true)
    expect(canHost(meal("a", "2026-12-03", "lunch", null, { cookTime: "quick" }), pasta)).toBe(false)
    expect(canHost(meal("a", "2026-12-03", "lunch", null, { attendees: vegetarian }), pasta)).toBe(false)
  })

  it("does not host a meal where nobody eats", () => {
    const empty = meal("a", "2026-12-03", "lunch", null, { attendees: [] })
    expect(canHost(empty, pasta)).toBe(false)
  })
})

describe("moveOptions", () => {
  const pending = meal("p", "2026-12-01", "dinner", pasta, { state: "pending" })
  const meals = [
    pending,
    meal("past", "2026-12-01", "dinner", lentils),
    meal("today", "2026-12-02", "lunch", lentils),
    meal("quick", "2026-12-02", "dinner", null, { cookTime: "quick" }),
    meal("veg", "2026-12-03", "lunch", null, { attendees: vegetarian }),
    meal("ok", "2026-12-03", "dinner", tortilla),
  ]

  it("offers only later meals ahead that can host the dish", () => {
    expect(moveOptions(pending, meals, NOW).map((m) => m.id)).toEqual(["today", "ok"])
  })

  it("leaves out a meal that already passed", () => {
    const evening = new Date("2026-12-02T20:00:00Z") // 17:00 in Chile: lunch is over.
    expect(moveOptions(pending, meals, evening).map((m) => m.id)).toEqual(["ok"])
  })
})

describe("applyMove", () => {
  it("moves into an empty meal without displacing anything", () => {
    const meals = [
      meal("p", "2026-12-01", "dinner", pasta, { state: "pending" }),
      meal("empty", "2026-12-03", "lunch", null),
      meal("next", "2026-12-03", "dinner", tortilla),
    ]
    const { meals: after, toNextWeek } = applyMove(meals, "p", "empty", NOW)
    expect(after.find((m) => m.id === "empty")?.dish?.name).toBe(pasta.name)
    expect(after.find((m) => m.id === "next")?.dish?.name).toBe(tortilla.name)
    expect(after.find((m) => m.id === "p")?.state).toBe("moved")
    expect(after.find((m) => m.id === "p")?.dish).toBeNull()
    expect(toNextWeek).toEqual([])
  })

  it("displaces the following dishes one meal each", () => {
    const meals = [
      meal("p", "2026-12-01", "dinner", pasta, { state: "pending" }),
      meal("a", "2026-12-03", "lunch", lentils),
      meal("b", "2026-12-03", "dinner", tortilla),
      meal("c", "2026-12-04", "lunch", null),
    ]
    const { meals: after, toNextWeek } = applyMove(meals, "p", "a", NOW)
    expect(after.find((m) => m.id === "a")?.dish?.name).toBe(pasta.name)
    expect(after.find((m) => m.id === "b")?.dish?.name).toBe(lentils.name)
    expect(after.find((m) => m.id === "c")?.dish?.name).toBe(tortilla.name)
    expect(toNextWeek).toEqual([])
  })

  it("sends the last displaced dish to next week when there is no room", () => {
    const meals = [
      meal("p", "2026-12-01", "dinner", pasta, { state: "pending" }),
      meal("a", "2026-12-03", "lunch", lentils),
      meal("b", "2026-12-03", "dinner", tortilla, { cookTime: "quick" }),
    ]
    const { meals: after, toNextWeek } = applyMove(meals, "p", "a", NOW)
    expect(after.find((m) => m.id === "a")?.dish?.name).toBe(pasta.name)
    expect(after.find((m) => m.id === "b")?.dish?.name).toBe(tortilla.name)
    expect(toNextWeek.map((d) => d.name)).toEqual([lentils.name])
  })
})
