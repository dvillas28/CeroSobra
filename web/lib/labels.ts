import type { AgeBand, Appetite, CookTime, Meal, Restriction } from "@/lib/types"

/** Interface words for domain values, from docs/diseno/textos-interfaz.md. */

export const AGE_BAND_LABELS: Record<AgeBand, string> = {
  child: "Niño o niña",
  teen: "Adolescente",
  adult: "Adulto",
  senior: "Adulto mayor",
}

export const APPETITE_LABELS: Record<Appetite, string> = {
  low: "Come poco",
  normal: "Normal",
  high: "Come harto",
}

export const DIET_LABELS = {
  vegetarian: "Vegetariano",
  vegan: "Vegano",
  gluten_free: "Sin gluten",
  lactose_free: "Sin lactosa",
  no_pork: "Sin cerdo",
} as const satisfies Partial<Record<Restriction, string>>

export const ALLERGY_LABELS = {
  peanut: "Maní",
  tree_nuts: "Frutos secos",
  shellfish: "Mariscos",
  fish: "Pescado",
  egg: "Huevo",
  soy: "Soya",
} as const satisfies Partial<Record<Restriction, string>>

export const RESTRICTION_LABELS: Record<Restriction, string> = { ...DIET_LABELS, ...ALLERGY_LABELS }

export const MEAL_LABELS: Record<Meal, string> = { lunch: "almuerzo", dinner: "cena" }

export const COOK_TIME_LABELS: Record<CookTime, string> = {
  quick: "rápido",
  normal: "normal",
  relaxed: "sin apuro",
}
