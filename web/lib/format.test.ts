import { describe, expect, it } from "vitest"

import { getEntry } from "@/lib/catalog"
import { formatAmount, formatPackage, slotLabel } from "@/lib/format"

describe("formatAmount", () => {
  it("rounds and switches to kg or L from 1000", () => {
    expect(formatAmount(384, "g")).toBe("384 g")
    expect(formatAmount(1500, "g")).toBe("1,5 kg")
    expect(formatAmount(1000, "ml")).toBe("1 L")
    expect(formatAmount(22.5, "g")).toBe("23 g")
  })

  it("names units in singular or plural", () => {
    expect(formatAmount(1, "unit")).toBe("1 unidad")
    expect(formatAmount(4, "unit")).toBe("4 unidades")
  })
})

describe("formatPackage", () => {
  it("shows the package size of a catalog entry", () => {
    expect(formatPackage(getEntry("arroz")!)).toBe("1 kg")
    expect(formatPackage(getEntry("spaghetti")!)).toBe("400 g")
    expect(formatPackage(getEntry("huevos")!)).toBe("12 unidades")
  })
})

describe("slotLabel", () => {
  it("writes the day and meal starting with a capital letter", () => {
    expect(slotLabel({ date: "2026-11-30", meal: "lunch" })).toBe("Lun almuerzo")
    expect(slotLabel({ date: "2026-12-03", meal: "dinner" })).toBe("Jue cena")
  })
})
