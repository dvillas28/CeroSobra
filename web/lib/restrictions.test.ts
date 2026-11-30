import { describe, expect, it } from "vitest"

import { COOK_TIME_MINUTES, RESTRICTION_TAGS, dishConflicts } from "@/lib/restrictions"
import type { Dish } from "@/lib/types"

const dish = (...codes: string[]): Dish => ({
  name: "x",
  minutes: 10,
  ingredients: codes.map((code) => ({ code, qty: 100 })),
})

describe("dishConflicts", () => {
  it("blocks meat and fish for vegetarians", () => {
    expect(dishConflicts(dish("salmon"), { restrictions: ["vegetarian"], excludedCodes: [] })).toEqual([
      "salmon",
    ])
    expect(
      dishConflicts(dish("arroz", "pechuga-pollo"), { restrictions: ["vegetarian"], excludedCodes: [] }),
    ).toEqual(["pechuga-pollo"])
  })

  it("blocks egg and lactose for vegans", () => {
    expect(dishConflicts(dish("huevos"), { restrictions: ["vegan"], excludedCodes: [] })).toEqual([
      "huevos",
    ])
    expect(dishConflicts(dish("leche"), { restrictions: ["vegan"], excludedCodes: [] })).toEqual([
      "leche",
    ])
  })

  it("blocks gluten for gluten free", () => {
    expect(
      dishConflicts(dish("salsa-de-soya"), { restrictions: ["gluten_free"], excludedCodes: [] }),
    ).toEqual(["salsa-de-soya"])
  })

  it("blocks excluded foods", () => {
    expect(
      dishConflicts(dish("champinones", "arroz"), { restrictions: [], excludedCodes: ["champinones"] }),
    ).toEqual(["champinones"])
  })

  it("returns nothing without restrictions", () => {
    expect(dishConflicts(dish("salmon", "huevos"), { restrictions: [], excludedCodes: [] })).toEqual([])
  })

  it("lists each conflicting code once", () => {
    expect(
      dishConflicts(dish("longaniza"), { restrictions: ["vegetarian", "no_pork"], excludedCodes: ["longaniza"] }),
    ).toEqual(["longaniza"])
  })
})

describe("constants", () => {
  it("maps allergies to their own tag", () => {
    expect(RESTRICTION_TAGS.peanut).toEqual(["peanut"])
    expect(RESTRICTION_TAGS.no_pork).toEqual(["pork"])
  })

  it("maps cook times to minutes", () => {
    expect(COOK_TIME_MINUTES).toEqual({ quick: 20, normal: 45, relaxed: null })
  })
})
