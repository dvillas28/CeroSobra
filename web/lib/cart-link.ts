import { entryBySku } from "@/lib/catalog"

export const JUMBO_CART_BASE = "https://www.jumbo.cl/"

export const CART_MESSAGES = {
  nothing:
    'Marcaste todo como "ya lo tengo", así que no hay nada para el carrito. Desmarca lo que te falte para armarlo.',
  inHome:
    "Lo que necesitan las comidas que quedan ya está en casa, así que no hay nada para el carrito. Si cambias un plato, aquí aparece lo que falte.",
  warning: "Revisa tu carrito: Jumbo puede omitir productos no disponibles.",
}

/**
 * Jumbo cart link: https://www.jumbo.cl/?sku=A,B&qty=1,2 (skill `enlace-carrito-jumbo`).
 * A single unknown SKU empties the whole cart in Jumbo, so any bad line stops the build
 * instead of being dropped silently.
 */
export function buildCartUrl(items: { sku: string; qty: number }[]): string | null {
  if (items.length === 0) return null
  const seen = new Set<string>()
  for (const { sku, qty } of items) {
    const entry = entryBySku(sku)
    if (!entry || !entry.verifiedAt) throw new Error(`SKU ${sku} is not in the curated catalog`)
    if (!Number.isInteger(qty) || qty <= 0) throw new Error(`Quantity ${qty} for SKU ${sku} must be a whole number above 0`)
    if (seen.has(sku)) throw new Error(`SKU ${sku} is repeated; add the quantities up first`)
    seen.add(sku)
  }
  const skus = items.map((i) => i.sku).join(",")
  const qtys = items.map((i) => i.qty).join(",")
  return `${JUMBO_CART_BASE}?sku=${skus}&qty=${qtys}`
}
