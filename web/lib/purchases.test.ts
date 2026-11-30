import { describe, expect, it } from "vitest"

import { canonicalItems, samePurchase } from "@/lib/purchases"

const a = { code: "arroz", sku: "1628", qty: 1 }
const b = { code: "spaghetti", sku: "2327", qty: 2 }

describe("samePurchase", () => {
  it("ignores the order of the items", () => {
    expect(samePurchase([a, b], [b, a])).toBe(true)
  })

  it("tells apart a different quantity", () => {
    expect(samePurchase([a, b], [a, { ...b, qty: 3 }])).toBe(false)
  })

  it("tells apart a missing item", () => {
    expect(samePurchase([a, b], [a])).toBe(false)
  })

  it("treats two empty lists as the same", () => {
    expect(samePurchase([], [])).toBe(true)
  })
})

describe("canonicalItems", () => {
  it("sorts by SKU so equal purchases store equal JSON", () => {
    expect(canonicalItems([b, a])).toEqual([a, b])
    expect(JSON.stringify(canonicalItems([b, a]))).toBe(JSON.stringify(canonicalItems([a, b])))
  })
})
