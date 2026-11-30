import type { CatalogEntry, Unit } from "@/lib/types"

type Range = [number, number]

/** Reasonable quantity per 1.0× portion, in the entry's unit (SPEC.md §6, rule 5). */
const UNIT_DEFAULT: Record<Unit, Range> = { g: [5, 300], ml: [5, 250], unit: [0.1, 3] }

const MEAT_AND_FISH: Range = [80, 250]
const DRY_GRAINS: Range = [50, 120]
const STAPLE_G: Range = [0.5, 10]
const STAPLE_ML: Range = [2, 30]

/** Per-code exceptions, checked before the group rules. */
const EXCEPTIONS: Record<string, Range> = {
  // Dry rice, pasta, legumes and quinoa
  arroz: DRY_GRAINS,
  spaghetti: DRY_GRAINS,
  "spaghetti-sin-gluten": DRY_GRAINS,
  "fideos-cabellos-de-angel": DRY_GRAINS,
  "fideos-corbatas": DRY_GRAINS,
  lentejas: DRY_GRAINS,
  "porotos-tortola": DRY_GRAINS,
  "porotos-negros": DRY_GRAINS,
  garbanzos: DRY_GRAINS,
  quinoa: DRY_GRAINS,
  // Meats used as a side or topping, not as the main protein
  jamon: [15, 100],
  longaniza: [40, 200],
  salchichas: [40, 200],
  atun: [30, 150],
  camarones: [40, 200],
  // Small amounts
  "queso-parmesano": [5, 40],
  cilantro: [1, 20],
  perejil: [1, 20],
  albahaca: [1, 20],
  "caldo-verduras": [0.1, 1],
  // Whole vegetables sold by the unit
  lechuga: [0.05, 0.5],
  brocoli: [0.1, 0.5],
  ajo: [0.05, 0.5],
  "zapallo-italiano": [0.2, 1],
  pimenton: [0.1, 1],
  pepino: [0.1, 1],
}

export function portionRange(entry: CatalogEntry): Range {
  const exception = EXCEPTIONS[entry.code]
  if (exception) return exception
  if (entry.staple && entry.unit === "g") return STAPLE_G
  if (entry.staple && entry.unit === "ml") return STAPLE_ML
  const isMeatOrFish = entry.tags.some((t) => t === "meat" || t === "fish" || t === "shellfish")
  if (isMeatOrFish && entry.unit === "g") return MEAT_AND_FISH
  return UNIT_DEFAULT[entry.unit]
}
