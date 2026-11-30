import { describe, expect, it } from "vitest"

import { menuResponseSchema, type MenuResponse } from "@/lib/menu-schema"
import { normalizeDishName, validateMenu, type MealRequest } from "@/lib/menu-validate"
import type { Attendee, Dish } from "@/lib/types"

const cami: Attendee = {
  personId: "p1",
  alias: "Cami",
  factor: 1,
  restrictions: ["vegetarian"],
  excludedCodes: [],
  ateOut: false,
}
const papa: Attendee = { ...cami, personId: "p2", alias: "Papá", restrictions: [] }

const lunch: MealRequest = {
  key: "2026-11-30:lunch",
  date: "2026-11-30",
  meal: "lunch",
  cookTime: "quick",
  attendees: [cami, papa],
}
const dinner: MealRequest = {
  key: "2026-11-30:dinner",
  date: "2026-11-30",
  meal: "dinner",
  cookTime: "normal",
  attendees: [papa],
}

const veggie: Dish = {
  name: "Tortilla de verduras",
  minutes: 20,
  ingredients: [
    { code: "huevos", qty: 2 },
    { code: "zapallo-italiano", qty: 0.5 },
  ],
}
const chicken: Dish = {
  name: "Arroz con pollo",
  minutes: 40,
  ingredients: [
    { code: "arroz", qty: 80 },
    { code: "pechuga-pollo", qty: 150 },
  ],
}

function response(...meals: [MealRequest, Dish][]): MenuResponse {
  return { meals: meals.map(([r, dish]) => ({ date: r.date, meal: r.meal, dish })) }
}

const opts = { maxRepeats: 2, fixed: [] }

describe("validateMenu", () => {
  it("accepts a valid menu", () => {
    const { accepted, errors } = validateMenu([lunch, dinner], response([lunch, veggie], [dinner, chicken]), opts)
    expect(accepted.get(lunch.key)).toEqual(veggie)
    expect(accepted.get(dinner.key)).toEqual(chicken)
    expect(errors.size).toBe(0)
  })

  it("rule 1: rejects codes outside the catalog", () => {
    const dish = { ...chicken, ingredients: [{ code: "inventado", qty: 100 }] }
    const { accepted, errors } = validateMenu([dinner], response([dinner, dish]), opts)
    expect(accepted.has(dinner.key)).toBe(false)
    expect(errors.get(dinner.key)?.map((e) => e.rule)).toEqual([1])
  })

  it("rule 1: reports a missing meal", () => {
    const { errors } = validateMenu([lunch, dinner], response([lunch, veggie]), opts)
    expect(errors.get(dinner.key)).toEqual([{ rule: 1, detail: "missing meal" }])
  })

  it("rule 2: rejects a dish that clashes with someone eating", () => {
    const { errors } = validateMenu([lunch], response([lunch, { ...chicken, minutes: 20 }]), opts)
    expect(errors.get(lunch.key)?.map((e) => e.rule)).toEqual([2])
    expect(errors.get(lunch.key)?.[0].detail).toContain("pechuga-pollo")
  })

  it("rule 2: ignores people who ate out", () => {
    const away = { ...lunch, attendees: [{ ...cami, ateOut: true }, papa] }
    const { errors } = validateMenu([away], response([away, { ...chicken, minutes: 20 }]), opts)
    expect(errors.size).toBe(0)
  })

  it("rule 3: enforces cook time", () => {
    const { errors } = validateMenu([lunch], response([lunch, { ...veggie, minutes: 30 }]), opts)
    expect(errors.get(lunch.key)?.map((e) => e.rule)).toEqual([3])
    const relaxed = { ...dinner, cookTime: "relaxed" as const }
    const slow = validateMenu([relaxed], response([relaxed, { ...chicken, minutes: 200 }]), opts)
    expect(slow.errors.size).toBe(0)
  })

  it("rule 3: rejects zero or fractional minutes", () => {
    const zero = validateMenu([dinner], response([dinner, { ...chicken, minutes: 0 }]), opts)
    expect(zero.errors.get(dinner.key)?.map((e) => e.rule)).toEqual([3])
  })

  it("rule 4: limits repeats, ignoring case, accents and spaces", () => {
    const days = ["2026-11-30", "2026-12-01", "2026-12-02"].map((date) => ({
      ...dinner,
      date,
      key: `${date}:dinner`,
    }))
    const names = ["Arroz con Pollo", "arroz con pollo ", "Arróz con pollo"]
    const res = response(...days.map((d, i): [MealRequest, Dish] => [d, { ...chicken, name: names[i] }]))
    const { accepted, errors } = validateMenu(days, res, opts)
    expect(accepted.size).toBe(2)
    expect(errors.get(days[2].key)?.map((e) => e.rule)).toEqual([4])
  })

  it("rule 4: a repeated name must keep the same ingredients", () => {
    const meatless = { ...chicken, ingredients: [{ code: "arroz", qty: 80 }] }
    const { accepted, errors } = validateMenu(
      [dinner, { ...dinner, date: "2026-12-01", key: "2026-12-01:dinner" }],
      {
        meals: [
          { date: "2026-11-30", meal: "dinner", dish: chicken },
          { date: "2026-12-01", meal: "dinner", dish: { ...meatless, name: "arroz con pollo" } },
        ],
      },
      opts,
    )
    expect(accepted.size).toBe(1)
    expect(errors.get("2026-12-01:dinner")?.[0].detail).toContain("other ingredients")
  })

  it("rule 4: counts fixed dishes", () => {
    const { errors } = validateMenu([dinner], response([dinner, chicken]), {
      maxRepeats: 2,
      fixed: [chicken, chicken],
    })
    expect(errors.get(dinner.key)?.map((e) => e.rule)).toEqual([4])
  })

  it("rule 5: rejects quantities out of range", () => {
    for (const qty of [500, 0, -1]) {
      const dish = { ...chicken, ingredients: [{ code: "arroz", qty }] }
      const { errors } = validateMenu([dinner], response([dinner, dish]), opts)
      expect(errors.get(dinner.key)?.map((e) => e.rule), String(qty)).toEqual([5])
    }
  })

  it("keeps only the first answer for a repeated meal", () => {
    const res = response([dinner, chicken], [dinner, { ...chicken, name: "Otro plato" }])
    const { accepted } = validateMenu([dinner], res, opts)
    expect(accepted.get(dinner.key)?.name).toBe("Arroz con pollo")
  })

  it("ignores meals that were not requested", () => {
    const { accepted, errors } = validateMenu([dinner], response([dinner, chicken], [lunch, veggie]), opts)
    expect([...accepted.keys()]).toEqual([dinner.key])
    expect(errors.size).toBe(0)
  })
})

describe("normalizeDishName", () => {
  it("lowercases, strips accents and collapses spaces", () => {
    expect(normalizeDishName("  Arróz  con POLLO ")).toBe("arroz con pollo")
  })
})

describe("menuResponseSchema", () => {
  it("parses quantities the validator must reject, so one bad meal does not sink the menu", () => {
    const parsed = menuResponseSchema.safeParse(
      response([dinner, { ...chicken, ingredients: [{ code: "arroz", qty: 0 }] }]),
    )
    expect(parsed.success).toBe(true)
  })

  it("rejects an unknown meal type", () => {
    const parsed = menuResponseSchema.safeParse({
      meals: [{ date: "2026-11-30", meal: "breakfast", dish: chicken }],
    })
    expect(parsed.success).toBe(false)
  })
})
