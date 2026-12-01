import { describe, expect, it } from "vitest"

import { ATE_OUT_MESSAGES, applyAteOut, validateAteOut } from "@/lib/ate-out"
import type { PlannedMeal } from "@/lib/types"

const meal: PlannedMeal = {
  id: "m1",
  date: "2026-12-02",
  meal: "dinner",
  cookTime: "quick",
  guests: 0,
  attendees: [
    { personId: "cami", alias: "Cami", factor: 1, restrictions: [], excludedCodes: [], ateOut: false },
    { personId: "seba", alias: "Seba", factor: 1, restrictions: [], excludedCodes: [], ateOut: false },
  ],
  dish: { name: "Tallarines", minutes: 20, ingredients: [{ code: "spaghetti", qty: 100 }] },
  recipeId: "r1",
  state: "planned",
  carriedFromMealId: null,
}

describe("validateAteOut", () => {
  it("asks for at least one person", () => {
    expect(validateAteOut([])).toBe(ATE_OUT_MESSAGES.nobody)
    expect(validateAteOut(["cami"])).toBeNull()
  })
})

describe("applyAteOut", () => {
  it("leaves the dish pending when everybody ate out after buying", () => {
    const result = applyAteOut(meal, ["cami", "seba"], true)
    expect(result.state).toBe("pending")
    expect(result.clearDish).toBe(false)
    expect(result.attendees.every((a) => a.ateOut)).toBe(true)
  })

  it("clears the dish when everybody ate out before buying", () => {
    const result = applyAteOut(meal, ["cami", "seba"], false)
    expect(result.state).toBe("planned")
    expect(result.clearDish).toBe(true)
  })

  it("cooks the dish anyway when only some ate out", () => {
    const result = applyAteOut(meal, ["seba"], true)
    expect(result.state).toBe("planned")
    expect(result.clearDish).toBe(false)
    expect(result.attendees.find((a) => a.personId === "seba")?.ateOut).toBe(true)
    expect(result.attendees.find((a) => a.personId === "cami")?.ateOut).toBe(false)
  })

  it("cooks the dish when guests still eat at home", () => {
    const result = applyAteOut({ ...meal, guests: 2 }, ["cami", "seba"], true)
    expect(result.state).toBe("planned")
    expect(result.clearDish).toBe(false)
  })

  it("ignores ids of people who do not eat in that meal", () => {
    const result = applyAteOut(meal, ["flo"], true)
    expect(result.attendees.some((a) => a.ateOut)).toBe(false)
  })
})
