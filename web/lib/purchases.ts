import type { PurchaseItem } from "@/lib/db/schema"

export type { PurchaseItem }

/** Items sorted by SKU, with only code, sku and qty, so equal purchases store equal JSON. */
export function canonicalItems(items: PurchaseItem[]): PurchaseItem[] {
  return items
    .map(({ code, sku, qty }) => ({ code, sku, qty }))
    .sort((x, y) => x.sku.localeCompare(y.sku))
}

/** Same products and quantities, in any order. */
export function samePurchase(a: PurchaseItem[], b: PurchaseItem[]): boolean {
  if (a.length !== b.length) return false
  const x = canonicalItems(a)
  const y = canonicalItems(b)
  return x.every((item, i) => item.sku === y[i].sku && item.qty === y[i].qty)
}
