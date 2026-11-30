import { describe, expect, it } from "vitest"

import { CATEGORIES } from "@/lib/catalog"
import { buildShoppingList, emptyCartReason, type ListItem, type ShoppingList } from "@/lib/shopping-list"
import type { Ingredient, PlannedMeal } from "@/lib/types"

// 09:00 in Chile on Monday 30 Nov 2026 (UTC-3).
const NOW = new Date("2026-11-30T12:00:00Z")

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

function build(
  meals: PlannedMeal[],
  opts: { alreadyHave?: string[]; pantry?: Record<string, number>; covered?: string[] } = {},
): ShoppingList {
  return buildShoppingList({
    meals,
    now: NOW,
    alreadyHave: new Set(opts.alreadyHave ?? []),
    pantry: new Map(Object.entries(opts.pantry ?? {})),
    covered: (id) => (opts.covered ?? []).includes(id),
  })
}

function allItems(list: ShoppingList): ListItem[] {
  return [...list.toBuy.flatMap((g) => g.items), ...list.staples, ...list.pending]
}

function find(list: ShoppingList, code: string): ListItem | undefined {
  return allItems(list).find((i) => i.code === code)
}

const twoRiceMeals = [
  meal("m1", "2026-12-01", [{ code: "arroz", qty: 80 }]),
  meal("m2", "2026-12-02", [{ code: "arroz", qty: 80 }], { meal: "lunch" }),
]

describe("buildShoppingList", () => {
  it("adds up needs across meals and rounds packages up", () => {
    const rice = find(build(twoRiceMeals), "arroz")!
    expect(rice.needed).toBe(616)
    expect(rice.packages).toBe(1)
    expect(rice.leftover).toBe(384)
    expect(rice.destinations).toEqual([
      { date: "2026-12-01", meal: "dinner" },
      { date: "2026-12-02", meal: "lunch" },
    ])
  })

  it("puts the products to buy in the cart with their SKU", () => {
    const list = build(twoRiceMeals)
    expect(list.cart).toEqual([{ sku: "1628", qty: 1, code: "arroz" }])
  })

  it("subtracts what is at home before counting packages", () => {
    const list = build(twoRiceMeals, { pantry: { arroz: 700 } })
    const rice = find(list, "arroz")!
    expect(rice.inHome).toBe(700)
    expect(rice.packages).toBe(0)
    expect(list.cart.map((c) => c.code)).not.toContain("arroz")
  })

  it("keeps an already-have product on the list but out of the cart", () => {
    const meals = [meal("m1", "2026-12-01", [{ code: "tomate", qty: 100 }])]
    const list = build(meals, { alreadyHave: ["tomate"] })
    const tomato = find(list, "tomate")!
    expect(tomato.alreadyHave).toBe(true)
    expect(tomato.destinations).toEqual([{ date: "2026-12-01", meal: "dinner" }])
    expect(list.cart).toEqual([])
  })

  it("lists staples apart from the products to buy", () => {
    const meals = [meal("m1", "2026-12-01", [{ code: "arroz", qty: 80 }, { code: "sal", qty: 2 }])]
    const list = build(meals, { alreadyHave: ["sal"] })
    expect(list.staples.map((i) => i.code)).toEqual(["sal"])
    expect(list.toBuy.flatMap((g) => g.items).map((i) => i.code)).toEqual(["arroz"])
    expect(list.cart.map((c) => c.code)).toEqual(["arroz"])
  })

  it("sends an unmarked staple to the cart", () => {
    const meals = [meal("m1", "2026-12-01", [{ code: "sal", qty: 2 }])]
    expect(build(meals).cart.map((c) => c.code)).toEqual(["sal"])
  })

  it("ignores meals that already passed", () => {
    // Sunday 29 Nov dinner ended at 23:00 the day before NOW.
    const meals = [meal("old", "2026-11-29", [{ code: "lentejas", qty: 70 }]), ...twoRiceMeals]
    expect(find(build(meals), "lentejas")).toBeUndefined()
  })

  it("ignores meals without a dish and meals that are pending or moved", () => {
    const meals = [
      meal("none", "2026-12-01", [], { dish: null, meal: "lunch" }),
      meal("pend", "2026-12-03", [{ code: "lentejas", qty: 70 }], { state: "pending" }),
      meal("moved", "2026-12-04", [{ code: "quinoa", qty: 60 }], { state: "moved" }),
    ]
    expect(allItems(build(meals))).toEqual([])
  })

  it("counts only who eats at home while no purchase covers the meal", () => {
    const meals = [
      meal("m1", "2026-12-01", [{ code: "arroz", qty: 100 }], {
        guests: 0,
        attendees: [
          { personId: "a", alias: "A", factor: 1.0, restrictions: [], excludedCodes: [], ateOut: false },
          { personId: "b", alias: "B", factor: 1.0, restrictions: [], excludedCodes: [], ateOut: true },
        ],
      }),
    ]
    expect(find(build(meals), "arroz")!.needed).toBe(100)
    expect(find(build(meals, { covered: ["m1"] }), "arroz")!.needed).toBe(200)
  })

  it("shows carried meals as already at home and keeps them out of the cart", () => {
    const meals = [
      meal("carried", "2026-12-01", [{ code: "zapallo", qty: 150 }], { carriedFromMealId: "prev" }),
      meal("m2", "2026-12-02", [{ code: "zapallo", qty: 150 }]),
    ]
    const list = build(meals, { pantry: { zapallo: 600 } })
    expect(list.pending.map((i) => i.code)).toEqual(["zapallo"])
    expect(list.pending[0].destinations).toEqual([{ date: "2026-12-01", meal: "dinner" }])
    expect(list.pending[0].packages).toBe(0)
    // 600 g at home − 577.5 g for the carried meal leaves 22.5 g for the other one.
    const toBuy = list.toBuy.flatMap((g) => g.items).find((i) => i.code === "zapallo")!
    expect(toBuy.inHome).toBe(22.5)
    expect(toBuy.packages).toBe(1)
  })

  it("gives every item at least one destination (rule 6)", () => {
    const meals = [
      meal("m1", "2026-12-01", [{ code: "arroz", qty: 80 }, { code: "sal", qty: 2 }, { code: "pollo-x", qty: 1 }]),
      meal("m2", "2026-12-02", [{ code: "tomate", qty: 100 }, { code: "leche", qty: 50 }]),
    ]
    const items = allItems(build(meals))
    expect(items.length).toBeGreaterThan(0)
    for (const item of items) expect(item.destinations.length).toBeGreaterThanOrEqual(1)
  })

  it("orders the sections to buy as CATEGORIES", () => {
    const meals = [
      meal("m1", "2026-12-01", [
        { code: "arvejas", qty: 50 },
        { code: "arroz", qty: 80 },
        { code: "leche", qty: 50 },
        { code: "salmon", qty: 120 },
        { code: "tomate", qty: 100 },
        { code: "pan-hamburguesa", qty: 1 },
      ]),
    ]
    const order = build(meals).toBuy.map((g) => g.category)
    expect(order).toEqual([...CATEGORIES])
  })
})

describe("emptyCartReason", () => {
  it("says the cart is empty because everything is at home", () => {
    const list = build(twoRiceMeals, { pantry: { arroz: 1000 } })
    expect(list.cart).toHaveLength(0)
    expect(emptyCartReason(list)).toBe("in-home")
  })

  it("says the cart is empty because everything is marked", () => {
    const list = build(twoRiceMeals, { alreadyHave: ["arroz"] })
    expect(emptyCartReason(list)).toBe("marked")
  })
})
