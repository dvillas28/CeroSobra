import { describe, expect, it } from "vitest"

import { recipeOptions } from "@/lib/recipe-options"
import type { Dish, PlannedMeal } from "@/lib/types"

const meal: PlannedMeal = {
  id: "m1",
  date: "2026-12-03",
  meal: "dinner",
  cookTime: "normal",
  guests: 0,
  attendees: [{ personId: "cami", alias: "Cami", factor: 1, restrictions: [], excludedCodes: [], ateOut: false }],
  dish: { name: "Arroz con huevo", minutes: 20, ingredients: [{ code: "arroz", qty: 80 }] },
  recipeId: "r-current",
  state: "planned",
  carriedFromMealId: null,
}

function recipe(id: string, dish: Dish) {
  return { id, ...dish }
}

const lentils = recipe("lentils", {
  name: "Lentejas",
  minutes: 40,
  ingredients: [
    { code: "lentejas", qty: 80 },
    { code: "zanahoria", qty: 40 },
  ],
})
const chicken = recipe("chicken", {
  name: "Pollo con arroz",
  minutes: 35,
  ingredients: [
    { code: "pechuga-pollo", qty: 150 },
    { code: "arroz", qty: 80 },
  ],
})
const slow = recipe("slow", { name: "Porotos granados", minutes: 90, ingredients: [{ code: "porotos-granados", qty: 100 }] })

function other(id: string, dish: Dish): PlannedMeal {
  return { ...meal, id, date: "2026-12-04", dish, recipeId: id }
}

describe("recipeOptions", () => {
  it("leaves out dishes that break the meal's rules", () => {
    const vegetarian: PlannedMeal = {
      ...meal,
      attendees: [{ ...meal.attendees[0], restrictions: ["vegetarian"] }],
    }
    const ids = recipeOptions(vegetarian, [lentils, chicken, slow], [], new Map(), 2).map((o) => o.recipe.id)
    expect(ids).toEqual(["lentils"])
  })

  it("leaves out a dish that already reached the repeat limit", () => {
    const others = [other("o1", lentils), other("o2", lentils)]
    const ids = recipeOptions(meal, [lentils, chicken], others, new Map(), 2).map((o) => o.recipe.id)
    expect(ids).toEqual(["chicken"])
  })

  it("leaves out the dish the meal already has", () => {
    const current = recipe("r-current", meal.dish!)
    const ids = recipeOptions(meal, [current, lentils], [], new Map(), 2).map((o) => o.recipe.id)
    expect(ids).toEqual(["lentils"])
  })

  it("puts first the dishes with more ingredients at home", () => {
    const pantry = new Map([
      ["pechuga-pollo", 300],
      ["arroz", 500],
    ])
    const options = recipeOptions(meal, [lentils, chicken], [], pantry, 2)
    expect(options.map((o) => o.recipe.id)).toEqual(["chicken", "lentils"])
    expect(options[0].inHome).toEqual(["pechuga-pollo", "arroz"])
    expect(options[1].toBuy).toEqual(["lentejas", "zanahoria"])
  })

  it("counts how many times the dish is already in the menu", () => {
    const options = recipeOptions(meal, [chicken], [other("o1", chicken)], new Map(), 2)
    expect(options[0].timesInMenu).toBe(1)
  })
})
