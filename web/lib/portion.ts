import type { AgeBand, Appetite } from "@/lib/types"

export type Sex = "male" | "female"
export type Activity = "sedentary" | "light" | "moderate" | "high"

export type BodyData = {
  weightKg: number
  heightCm: number
  age: number
  sex: Sex
  activity: Activity
}

const AGE_BASE: Record<AgeBand, number> = { child: 0.6, teen: 1, adult: 1, senior: 0.85 }
const APPETITE: Record<Appetite, number> = { low: 0.8, normal: 1, high: 1.25 }
const ACTIVITY: Record<Activity, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  high: 1.725,
}

const MIN_FACTOR = 0.4
const MAX_FACTOR = 1.6
const REFERENCE_KCAL = 2000

/** Rounds to the nearest 0.05 and caps to 0.4–1.6. */
function roundFactor(x: number): number {
  const rounded = Number((Math.round(x / 0.05) * 0.05).toFixed(2))
  return Math.min(MAX_FACTOR, Math.max(MIN_FACTOR, rounded))
}

export function quickFactor(age: AgeBand, appetite: Appetite): number {
  return roundFactor(AGE_BASE[age] * APPETITE[appetite])
}

/** Mifflin-St Jeor × activity, over a 2000 kcal reference. Calories are never shown. */
export function bodyFactor(d: BodyData): number {
  const base = 10 * d.weightKg + 6.25 * d.heightCm - 5 * d.age + (d.sex === "male" ? 5 : -161)
  return roundFactor((base * ACTIVITY[d.activity]) / REFERENCE_KCAL)
}

export function factorLabel(f: number): "pequeña" | "normal" | "grande" {
  if (f < 0.9) return "pequeña"
  if (f > 1.1) return "grande"
  return "normal"
}

/** "1,3×", "1,0×", "0,85×". */
export function formatFactor(f: number): string {
  let text = f.toFixed(2)
  if (text.endsWith("0")) text = text.slice(0, -1)
  return `${text.replace(".", ",")}×`
}

/** Accepts "1,3" and "1.3". */
export function parseDecimal(input: string): number | null {
  const text = input.trim()
  if (!/^(\d+([.,]\d+)?|[.,]\d+)$/.test(text)) return null
  return Number(text.replace(",", "."))
}

const SEXES: Sex[] = ["male", "female"]
const ACTIVITIES = Object.keys(ACTIVITY) as Activity[]

function isNumber(x: unknown): x is number {
  return typeof x === "number" && Number.isFinite(x)
}

/** Returns the message from textos-interfaz.md, or null when the data is valid. */
export function validateBodyData(d: Partial<BodyData>): string | null {
  if (
    !isNumber(d.weightKg) ||
    !isNumber(d.heightCm) ||
    !isNumber(d.age) ||
    !d.sex ||
    !SEXES.includes(d.sex) ||
    !d.activity ||
    !ACTIVITIES.includes(d.activity)
  ) {
    return "Completa peso, altura, edad, sexo y actividad para calcular la porción, o elige cuánto come."
  }
  if (d.weightKg < 2 || d.weightKg > 300) {
    return "Revisa el peso: escribe un número entre 2 y 300 kg."
  }
  if (d.heightCm < 50 || d.heightCm > 250) {
    return "Revisa la altura: escribe un número entre 50 y 250 cm."
  }
  if (d.age < 1 || d.age > 120) {
    return "Revisa la edad: escribe un número entre 1 y 120 años."
  }
  return null
}
