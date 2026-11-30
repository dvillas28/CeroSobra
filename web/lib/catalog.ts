import catalogJson from "@/data/catalog.json"
import type { CatalogEntry } from "@/lib/types"

export { CATEGORIES } from "@/lib/types"

export const catalog: CatalogEntry[] = catalogJson as CatalogEntry[]

const byCode = new Map(catalog.map((e) => [e.code, e]))
const bySku = new Map(catalog.map((e) => [e.sku, e]))

export function getEntry(code: string): CatalogEntry | undefined {
  return byCode.get(code)
}

export function entryBySku(sku: string): CatalogEntry | undefined {
  return bySku.get(sku)
}
