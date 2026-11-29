import { describe, expect, it } from "vitest"

import { catalog, entryBySku, getEntry } from "@/lib/catalog"

describe("catalog", () => {
  it("has the 81 curated entries", () => {
    expect(catalog.length).toBe(81)
  })

  it("has unique codes", () => {
    const codes = catalog.map((e) => e.code)
    expect(new Set(codes).size).toBe(codes.length)
  })

  it("has unique, digit-only SKUs", () => {
    const skus = catalog.map((e) => e.sku)
    expect(new Set(skus).size).toBe(skus.length)
    for (const sku of skus) expect(sku).toMatch(/^\d+$/)
  })

  it("finds entries by code and SKU", () => {
    expect(getEntry("arroz")?.sku).toBe("1628")
    expect(getEntry("nope")).toBeUndefined()
    expect(entryBySku("1628")?.code).toBe("arroz")
    expect(entryBySku("0")).toBeUndefined()
  })

  it("uses only known units", () => {
    for (const e of catalog) expect(["g", "ml", "unit"]).toContain(e.unit)
  })

  it("has a positive package size for every entry", () => {
    for (const e of catalog) expect(e.packageSize).toBeGreaterThan(0)
  })
})
