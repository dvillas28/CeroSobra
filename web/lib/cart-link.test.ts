import { describe, expect, it } from "vitest"

import { buildCartUrl } from "@/lib/cart-link"

describe("buildCartUrl", () => {
  it("lists SKUs and quantities in the same order", () => {
    expect(
      buildCartUrl([
        { sku: "1628", qty: 1 },
        { sku: "2327", qty: 2 },
      ]),
    ).toBe("https://www.jumbo.cl/?sku=1628,2327&qty=1,2")
  })

  it("returns null for an empty list", () => {
    expect(buildCartUrl([])).toBeNull()
  })

  it("stops on a SKU that is not in the catalog", () => {
    expect(() => buildCartUrl([{ sku: "999999999", qty: 1 }])).toThrow()
  })

  it("stops on a quantity that is not a whole number above 0", () => {
    expect(() => buildCartUrl([{ sku: "1628", qty: 0 }])).toThrow()
    expect(() => buildCartUrl([{ sku: "1628", qty: -1 }])).toThrow()
    expect(() => buildCartUrl([{ sku: "1628", qty: 1.5 }])).toThrow()
  })

  it("stops on a repeated SKU, which must be added up first", () => {
    expect(() =>
      buildCartUrl([
        { sku: "1628", qty: 1 },
        { sku: "1628", qty: 1 },
      ]),
    ).toThrow()
  })
})
