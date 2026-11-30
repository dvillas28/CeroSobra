import { describe, expect, it } from "vitest"

import {
  bodyFactor,
  factorLabel,
  formatFactor,
  parseDecimal,
  quickFactor,
  validateBodyData,
} from "@/lib/portion"

describe("quickFactor", () => {
  it("multiplies age band base by appetite, rounded to 0.05", () => {
    expect(quickFactor("adult", "normal")).toBe(1)
    expect(quickFactor("child", "low")).toBe(0.5) // 0.48 → 0.5
    expect(quickFactor("senior", "normal")).toBe(0.85)
    expect(quickFactor("teen", "high")).toBe(1.25)
  })
})

describe("bodyFactor", () => {
  it("uses Mifflin-St Jeor over 2000 kcal", () => {
    expect(
      bodyFactor({ weightKg: 70, heightCm: 175, age: 30, sex: "male", activity: "moderate" }),
    ).toBe(1.3)
    expect(
      bodyFactor({ weightKg: 60, heightCm: 165, age: 40, sex: "female", activity: "sedentary" }),
    ).toBe(0.75)
  })

  it("caps the factor at 1.6", () => {
    expect(
      bodyFactor({ weightKg: 150, heightCm: 200, age: 20, sex: "male", activity: "high" }),
    ).toBe(1.6)
  })

  it("floors the factor at 0.4", () => {
    expect(
      bodyFactor({ weightKg: 10, heightCm: 80, age: 2, sex: "female", activity: "sedentary" }),
    ).toBe(0.4)
  })
})

describe("factorLabel", () => {
  it("puts the factor in words", () => {
    expect(factorLabel(0.85)).toBe("pequeña")
    expect(factorLabel(0.9)).toBe("normal")
    expect(factorLabel(1.1)).toBe("normal")
    expect(factorLabel(1.15)).toBe("grande")
  })
})

describe("formatFactor", () => {
  it("uses a decimal comma and the × sign", () => {
    expect(formatFactor(1.3)).toBe("1,3×")
    expect(formatFactor(1)).toBe("1,0×")
    expect(formatFactor(0.85)).toBe("0,85×")
  })
})

describe("parseDecimal", () => {
  it("accepts comma or dot", () => {
    expect(parseDecimal("1,3")).toBe(1.3)
    expect(parseDecimal("1.3")).toBe(1.3)
    expect(parseDecimal(" 2 ")).toBe(2)
  })

  it("rejects non numbers", () => {
    expect(parseDecimal("abc")).toBeNull()
    expect(parseDecimal("")).toBeNull()
    expect(parseDecimal("1,2,3")).toBeNull()
  })
})

describe("validateBodyData", () => {
  const ok = { weightKg: 70, heightCm: 170, age: 30, sex: "male", activity: "light" } as const

  it("asks for every field", () => {
    expect(validateBodyData({ weightKg: 70 })).toBe(
      "Completa peso, altura, edad, sexo y actividad para calcular la porción, o elige cuánto come.",
    )
  })

  it("checks ranges", () => {
    expect(validateBodyData({ ...ok, weightKg: 400 })).toBe(
      "Revisa el peso: escribe un número entre 2 y 300 kg.",
    )
    expect(validateBodyData({ ...ok, heightCm: 20 })).toBe(
      "Revisa la altura: escribe un número entre 50 y 250 cm.",
    )
    expect(validateBodyData({ ...ok, age: 0 })).toBe(
      "Revisa la edad: escribe un número entre 1 y 120 años.",
    )
  })

  it("accepts valid data", () => {
    expect(validateBodyData(ok)).toBeNull()
  })
})
