export type Meal = "lunch" | "dinner"
export type CookTime = "quick" | "normal" | "relaxed"
export type AgeBand = "child" | "teen" | "adult" | "senior"
export type Appetite = "low" | "normal" | "high"
export type Unit = "g" | "ml" | "unit"

/** Shopping-list sections, in the order they are shown. */
export const CATEGORIES = [
  "Frutas y verduras",
  "Carnes y pescados",
  "Lácteos y huevos",
  "Abarrotes",
  "Panadería",
  "Congelados",
] as const
export type Category = (typeof CATEGORIES)[number]

export type Tag =
  | "gluten"
  | "lactose"
  | "meat"
  | "pork"
  | "fish"
  | "shellfish"
  | "egg"
  | "soy"
  | "peanut"
  | "tree_nuts"

export type Restriction =
  | "vegetarian"
  | "vegan"
  | "gluten_free"
  | "lactose_free"
  | "no_pork"
  | "peanut"
  | "tree_nuts"
  | "shellfish"
  | "fish"
  | "egg"
  | "soy"

export type CatalogEntry = {
  code: string
  ingredient: string
  productName: string
  sku: string
  url: string
  packageSize: number
  unit: Unit
  tags: Tag[]
  perishable: boolean
  staple: boolean
  alternatives: string[]
  category: Category
  verifiedAt: string
}

/** qty is per 1.0× portion, in the catalog entry's unit. */
export type Ingredient = { code: string; qty: number }

export type Dish = { name: string; minutes: number; ingredients: Ingredient[] }

/** date is a calendar day, YYYY-MM-DD. */
export type Slot = { date: string; meal: Meal }

export type Attendee = {
  personId: string
  alias: string
  factor: number
  restrictions: Restriction[]
  excludedCodes: string[]
  ateOut: boolean
}

export type MealState = "planned" | "pending" | "moved"

export type PlannedMeal = Slot & {
  id: string
  cookTime: CookTime
  guests: number
  attendees: Attendee[]
  dish: Dish | null
  recipeId: string | null
  state: MealState
  carriedFromMealId: string | null
}
