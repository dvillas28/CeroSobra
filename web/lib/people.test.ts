import { describe, expect, it } from "vitest"

import { type PersonInput, describePerson, findPeopleError, resolveFactor, validatePeople } from "@/lib/people"

const cami: PersonInput = {
  alias: "Cami",
  ageBand: "adult",
  appetite: "normal",
  restrictions: ["vegetarian"],
  excludedCodes: [],
}

describe("validatePeople", () => {
  it("needs at least one person", () => {
    expect(validatePeople([])).toBe("Agrega al menos una persona para continuar.")
  })

  it("needs an alias for each person", () => {
    expect(validatePeople([cami, { ...cami, alias: "  " }])).toBe(
      "Escribe un alias para cada persona para continuar.",
    )
  })

  it("rejects repeated aliases, ignoring case and spaces", () => {
    expect(validatePeople([cami, { ...cami, alias: " cami " }])).toBe(
      "Ya hay una persona llamada Cami. Usa otro alias para distinguirlas.",
    )
  })

  it("rejects foods outside the catalog", () => {
    expect(validatePeople([{ ...cami, excludedCodes: ["inventado"] }])).not.toBeNull()
  })

  it("rejects unknown restrictions", () => {
    expect(validatePeople([{ ...cami, restrictions: ["keto" as never] }])).not.toBeNull()
  })

  it("checks the manual portion range", () => {
    expect(validatePeople([{ ...cami, manualFactor: 2 }])).toBe(
      "Revisa la porción de Cami: escribe un número entre 0,4 y 1,6.",
    )
  })

  it("accepts a valid household", () => {
    expect(
      validatePeople([
        cami,
        { ...cami, alias: "Flo", ageBand: "child", excludedCodes: ["champinones"], manualFactor: 0.6 },
      ]),
    ).toBeNull()
  })
})

describe("findPeopleError", () => {
  it("points a bad manual portion to its field and person", () => {
    expect(findPeopleError([cami, { ...cami, alias: "Flo", manualFactor: Number.NaN }])).toEqual({
      message: "Revisa la porción de Flo: escribe un número entre 0,4 y 1,6.",
      index: 1,
      field: "manual",
    })
  })

  it("points alias problems to the alias field", () => {
    expect(findPeopleError([cami, { ...cami, alias: "" }])).toMatchObject({ index: 1, field: "alias" })
    expect(findPeopleError([])).toMatchObject({ index: null, field: null })
  })
})

describe("resolveFactor", () => {
  it("prefers the manual factor", () => {
    expect(resolveFactor({ ...cami, manualFactor: 1.3 })).toEqual({ factor: 1.3, source: "manual" })
  })

  it("keeps the body-data factor unless there is a manual one", () => {
    expect(resolveFactor({ ...cami, bodyFactor: 1.15 })).toEqual({ factor: 1.15, source: "body" })
    expect(resolveFactor({ ...cami, bodyFactor: 1.15, manualFactor: 0.9 })).toEqual({ factor: 0.9, source: "manual" })
  })

  it("falls back to the quick factor", () => {
    expect(resolveFactor({ ...cami, ageBand: "child", appetite: "low" })).toEqual({
      factor: 0.5,
      source: "quick",
    })
  })
})

describe("describePerson", () => {
  it("summarizes a person in words", () => {
    expect(describePerson({ ...cami, appetite: "high", restrictions: [], excludedCodes: ["champinones"] })).toBe(
      "Come harto · porción grande (1,25×) · no come champiñones",
    )
    expect(describePerson(cami)).toBe("Normal · porción normal (1,0×) · vegetariano")
  })
})
