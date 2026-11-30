import { weekdayOf } from "@/lib/dates"
import { MEAL_LABELS } from "@/lib/labels"
import type { CatalogEntry, Slot, Unit } from "@/lib/types"

const WEEKDAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]

const decimal = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 1 })

/** "384 g", "1,5 kg", "1 L", "4 unidades". */
export function formatAmount(amount: number, unit: Unit): string {
  if (unit === "unit") {
    const n = Math.round(amount)
    return `${n} ${n === 1 ? "unidad" : "unidades"}`
  }
  if (amount >= 1000) return `${decimal.format(amount / 1000)} ${unit === "g" ? "kg" : "L"}`
  return `${Math.round(amount)} ${unit}`
}

/** The size of one package (or one bulk step) of a catalog entry. */
export function formatPackage(entry: CatalogEntry): string {
  return formatAmount(entry.packageSize, entry.unit)
}

/** Destination tag text (DESIGN.md §6.4): "Lun almuerzo", "Jue cena". */
export function slotLabel(slot: Slot): string {
  return `${WEEKDAYS[weekdayOf(slot.date)]} ${MEAL_LABELS[slot.meal]}`
}
