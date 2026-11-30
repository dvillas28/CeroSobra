import { getEntry } from "@/lib/catalog"
import { ALLERGY_LABELS, APPETITE_LABELS, DIET_LABELS } from "@/lib/labels"
import { factorLabel, formatFactor, quickFactor } from "@/lib/portion"
import { RESTRICTIONS } from "@/lib/restrictions"
import type { AgeBand, Appetite, Restriction } from "@/lib/types"

export type PersonInput = {
  id?: string
  alias: string
  ageBand: AgeBand
  appetite: Appetite
  /** Set when the person adjusted the portion by hand. */
  manualFactor?: number
  restrictions: Restriction[]
  excludedCodes: string[]
}

export const MIN_MANUAL_FACTOR = 0.4
export const MAX_MANUAL_FACTOR = 1.6

const AGE_BANDS: AgeBand[] = ["child", "teen", "adult", "senior"]
const APPETITES: Appetite[] = ["low", "normal", "high"]

/** Copy from docs/diseno/textos-interfaz.md. */
export const PEOPLE_MESSAGES = {
  none: "Agrega al menos una persona para continuar.",
  noAlias: "Escribe un alias para cada persona para continuar.",
  repeated: (alias: string) => `Ya hay una persona llamada ${alias}. Usa otro alias para distinguirlas.`,
  manualRange: (alias: string) => `Revisa la porción de ${alias}: escribe un número entre 0,4 y 1,6.`,
  unexpected: "Algo falló y no guardamos el cambio. Vuelve a intentarlo en un momento.",
}

export function normalizeAlias(alias: string): string {
  return alias.trim().toLocaleLowerCase("es-CL")
}

/** Returns the first problem as interface copy, or null. Runs on the client and again on the server. */
export function validatePeople(people: PersonInput[]): string | null {
  if (people.length === 0) return PEOPLE_MESSAGES.none

  const seen = new Map<string, string>()
  for (const p of people) {
    const alias = p.alias.trim()
    if (!alias) return PEOPLE_MESSAGES.noAlias
    const key = normalizeAlias(alias)
    const existing = seen.get(key)
    if (existing) return PEOPLE_MESSAGES.repeated(existing)
    seen.set(key, alias)

    if (!AGE_BANDS.includes(p.ageBand) || !APPETITES.includes(p.appetite)) {
      return PEOPLE_MESSAGES.unexpected
    }
    if (!p.restrictions.every((r) => RESTRICTIONS.includes(r))) return PEOPLE_MESSAGES.unexpected
    if (!p.excludedCodes.every((c) => getEntry(c))) return PEOPLE_MESSAGES.unexpected
    if (
      p.manualFactor !== undefined &&
      (!Number.isFinite(p.manualFactor) ||
        p.manualFactor < MIN_MANUAL_FACTOR ||
        p.manualFactor > MAX_MANUAL_FACTOR)
    ) {
      return PEOPLE_MESSAGES.manualRange(alias)
    }
  }
  return null
}

export function resolveFactor(p: PersonInput): { factor: number; source: "quick" | "manual" } {
  if (p.manualFactor !== undefined) return { factor: p.manualFactor, source: "manual" }
  return { factor: quickFactor(p.ageBand, p.appetite), source: "quick" }
}

/** "Su porción es normal (1,0×)" without the prefix: "normal (1,0×)". */
export function portionWords(factor: number): string {
  return `${factorLabel(factor)} (${formatFactor(factor)})`
}

/** One-line summary for a closed person card: "Come harto · porción grande (1,25×) · no come champiñones". */
export function describePerson(p: PersonInput): string {
  const parts = [APPETITE_LABELS[p.appetite], `porción ${portionWords(resolveFactor(p).factor)}`]
  const diets = p.restrictions
    .filter((r): r is keyof typeof DIET_LABELS => r in DIET_LABELS)
    .map((r) => DIET_LABELS[r].toLocaleLowerCase("es-CL"))
  parts.push(...diets)
  const allergies = p.restrictions
    .filter((r): r is keyof typeof ALLERGY_LABELS => r in ALLERGY_LABELS)
    .map((r) => ALLERGY_LABELS[r].toLocaleLowerCase("es-CL"))
  if (allergies.length > 0) parts.push(`alergia: ${allergies.join(", ")}`)
  const foods = p.excludedCodes.map((c) => getEntry(c)?.ingredient.toLocaleLowerCase("es-CL") ?? c)
  if (foods.length > 0) parts.push(`no come ${foods.join(", ")}`)
  return parts.join(" · ")
}
