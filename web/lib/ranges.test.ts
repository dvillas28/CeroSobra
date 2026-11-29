import { describe, expect, it } from "vitest"

import { catalog, getEntry } from "@/lib/catalog"
import { portionRange } from "@/lib/ranges"

describe("portionRange", () => {
  it("uses group exceptions", () => {
    expect(portionRange(getEntry("carne-molida")!)).toEqual([80, 250])
    expect(portionRange(getEntry("arroz")!)).toEqual([50, 120])
    expect(portionRange(getEntry("sal")!)).toEqual([0.5, 10])
    expect(portionRange(getEntry("aceite-vegetal")!)).toEqual([2, 30])
  })

  it("uses unit defaults", () => {
    expect(portionRange(getEntry("huevos")!)).toEqual([0.1, 3])
    expect(portionRange(getEntry("papa")!)).toEqual([5, 300])
    expect(portionRange(getEntry("leche")!)).toEqual([5, 250])
  })

  it("covers every catalog entry with a valid range", () => {
    for (const entry of catalog) {
      const [min, max] = portionRange(entry)
      expect(min, entry.code).toBeGreaterThan(0)
      expect(min, entry.code).toBeLessThan(max)
    }
  })
})
