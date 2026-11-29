import { describe, expect, it } from "vitest"

import {
  AiUnavailableError,
  MAX_RETRIES,
  buildMenuPrompt,
  generateMenu,
  type GenerateInput,
} from "@/lib/ai/menu-generate"
import { catalog } from "@/lib/catalog"
import type { MenuResponse } from "@/lib/menu-schema"
import type { MealRequest } from "@/lib/menu-validate"
import type { Attendee, Dish } from "@/lib/types"

const cami: Attendee = {
  personId: "p1",
  alias: "Cami",
  factor: 1,
  restrictions: ["vegetarian"],
  excludedCodes: ["champinones"],
  ateOut: false,
}

const lunch: MealRequest = {
  key: "2026-11-30:lunch",
  date: "2026-11-30",
  meal: "lunch",
  cookTime: "quick",
  attendees: [cami],
}
const dinner: MealRequest = {
  key: "2026-11-30:dinner",
  date: "2026-11-30",
  meal: "dinner",
  cookTime: "relaxed",
  attendees: [{ ...cami, restrictions: [], excludedCodes: [] }],
}

const veggie: Dish = {
  name: "Tortilla de zapallo italiano",
  minutes: 20,
  ingredients: [
    { code: "huevos", qty: 2 },
    { code: "zapallo-italiano", qty: 0.5 },
  ],
}
const cazuela: Dish = {
  name: "Cazuela de vacuno",
  minutes: 120,
  ingredients: [
    { code: "carne-cubos", qty: 150 },
    { code: "papa", qty: 150 },
  ],
}
const invalid: Dish = { ...cazuela, ingredients: [{ code: "inventado", qty: 100 }] }

const input: GenerateInput = {
  requests: [lunch, dinner],
  maxRepeats: 2,
  fixed: [],
  pantry: [{ code: "arroz", qty: 350 }],
}

function answer(...meals: [MealRequest, Dish][]): MenuResponse {
  return { meals: meals.map(([r, dish]) => ({ date: r.date, meal: r.meal, dish })) }
}

function fakeModel(responses: MenuResponse[]) {
  const prompts: string[] = []
  const call = async (prompt: string) => {
    prompts.push(prompt)
    return responses[Math.min(prompts.length - 1, responses.length - 1)]
  }
  return { call, prompts }
}

describe("generateMenu", () => {
  it("makes one call when the first answer is valid", async () => {
    const model = fakeModel([answer([lunch, veggie], [dinner, cazuela])])
    const { accepted, failed } = await generateMenu(input, model.call)
    expect(model.prompts).toHaveLength(1)
    expect(accepted.size).toBe(2)
    expect(failed.size).toBe(0)
  })

  it("retries only the meals that failed and keeps the valid ones", async () => {
    const model = fakeModel([
      answer([lunch, veggie], [dinner, invalid]),
      answer([dinner, cazuela]),
    ])
    const { accepted, failed } = await generateMenu(input, model.call)
    expect(model.prompts).toHaveLength(2)
    expect(model.prompts[1]).toContain(dinner.key)
    expect(model.prompts[1]).not.toContain(lunch.key)
    expect(model.prompts[1]).toContain("unknown catalog codes: inventado")
    expect(accepted.get(lunch.key)).toEqual(veggie)
    expect(accepted.get(dinner.key)).toEqual(cazuela)
    expect(failed.size).toBe(0)
  })

  it("counts dishes accepted earlier when checking repeats on a retry", async () => {
    const model = fakeModel([
      answer([lunch, veggie], [dinner, invalid]),
      answer([dinner, { ...veggie, minutes: 30 }]),
    ])
    const { failed } = await generateMenu({ ...input, maxRepeats: 1 }, model.call)
    expect(failed.get(dinner.key)?.map((e) => e.rule)).toEqual([4])
  })

  it("gives up after the retries and reports the meal", async () => {
    const model = fakeModel([answer([lunch, veggie], [dinner, invalid])])
    const { accepted, failed } = await generateMenu(input, model.call)
    expect(model.prompts).toHaveLength(1 + MAX_RETRIES)
    expect(model.prompts).toHaveLength(3)
    expect(accepted.has(lunch.key)).toBe(true)
    expect(failed.get(dinner.key)?.[0].rule).toBe(1)
  })

  it("turns a failing call into AiUnavailableError", async () => {
    const broken = async () => {
      throw new Error("network down")
    }
    await expect(generateMenu(input, broken)).rejects.toBeInstanceOf(AiUnavailableError)
  })

  it("does not call the model without meals", async () => {
    const model = fakeModel([answer()])
    const { accepted, failed } = await generateMenu({ ...input, requests: [] }, model.call)
    expect(model.prompts).toHaveLength(0)
    expect(accepted.size + failed.size).toBe(0)
  })
})

describe("buildMenuPrompt", () => {
  const prompt = buildMenuPrompt(input)

  it("lists every catalog code with its package size and unit", () => {
    for (const entry of catalog) {
      expect(prompt).toContain(`${entry.code} | ${entry.ingredient} | ${entry.packageSize} ${entry.unit}`)
    }
  })

  it("gives each meal its time limit and restrictions", () => {
    expect(prompt).toContain("2026-11-30:lunch")
    expect(prompt).toContain("max 20 min")
    expect(prompt).toContain("no time limit")
    expect(prompt).toContain("meat")
    expect(prompt).toContain("champinones")
  })

  it("mentions the pantry and the repeat limit", () => {
    expect(prompt).toContain("arroz: 350 g")
    expect(prompt).toContain("at most 2 times")
  })

  it("includes retry errors for the failed meals", () => {
    const retry = buildMenuPrompt(
      { ...input, requests: [dinner] },
      new Map([[dinner.key, [{ rule: 1 as const, detail: "missing meal" }]]]),
    )
    expect(retry).toContain("missing meal")
  })
})
