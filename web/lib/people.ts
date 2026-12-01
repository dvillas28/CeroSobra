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
  /**
   * Set when the saved portion came from body data. The server keeps the stored
   * factor and never trusts this number; changing age band or appetite clears it.
   */
  bodyFactor?: number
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

/** Where a problem is, so the form can show it under the right field. */
export type PeopleError = { message: string; index: number | null; field: "alias" | "manual" | null }

/** The first problem with the field and person it belongs to, or null. */
export function findPeopleError(people: PersonInput[]): PeopleError | null {
  if (people.length === 0) return { message: PEOPLE_MESSAGES.none, index: null, field: null }

  const seen = new Map<string, string>()
  for (const [index, p] of people.entries()) {
    const alias = p.alias.trim()
    if (!alias) return { message: PEOPLE_MESSAGES.noAlias, index, field: "alias" }
    const key = normalizeAlias(alias)
    const existing = seen.get(key)
    if (existing) return { message: PEOPLE_MESSAGES.repeated(existing), index, field: "alias" }
    seen.set(key, alias)

    if (
      !AGE_BANDS.includes(p.ageBand) ||
      !APPETITES.includes(p.appetite) ||
      !p.restrictions.every((r) => RESTRICTIONS.includes(r)) ||
      !p.excludedCodes.every((c) => getEntry(c))
    ) {
      return { message: PEOPLE_MESSAGES.unexpected, index, field: null }
    }
    if (
      p.manualFactor !== undefined &&
      (!Number.isFinite(p.manualFactor) ||
        p.manualFactor < MIN_MANUAL_FACTOR ||
        p.manualFactor > MAX_MANUAL_FACTOR)
    ) {
      return { message: PEOPLE_MESSAGES.manualRange(alias), index, field: "manual" }
    }
  }
  return null
}

/** Returns the first problem as interface copy, or null. Runs on the client and again on the server. */
export function validatePeople(people: PersonInput[]): string | null {
  return findPeopleError(people)?.message ?? null
}

export function resolveFactor(p: PersonInput): { factor: number; source: "quick" | "manual" | "body" } {
  if (p.manualFactor !== undefined) return { factor: p.manualFactor, source: "manual" }
  if (p.bodyFactor !== undefined) return { factor: p.bodyFactor, source: "body" }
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
