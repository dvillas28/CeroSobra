import { catalog, getEntry } from "@/lib/catalog"
import type { MealRequest, ValidationError } from "@/lib/menu-validate"
import { portionRange } from "@/lib/ranges"
import { COOK_TIME_MINUTES, RESTRICTION_TAGS } from "@/lib/restrictions"
import type { Dish } from "@/lib/types"

export type PantryHint = { code: string; qty: number }

export type GenerateInput = {
  requests: MealRequest[]
  maxRepeats: number
  /** Dishes already set this week (accepted or pending); they count for repeats. */
  fixed: Dish[]
  /** Leftovers at home from earlier weeks, to use first. */
  pantry: PantryHint[]
}

/** Dishes from docs/catalogo/platos-base.md that work with the catalog. */
const EXAMPLE_DISHES = [
  "Cazuela de pollo",
  "Porotos granados",
  "Lentejas con arroz",
  "Charquicán",
  "Pastel de choclo",
  "Arroz con pollo",
  "Tallarines con salsa boloñesa",
  "Tortilla de zapallo italiano",
  "Merluza apanada con puré",
  "Salmón al horno con arroz y brócoli",
  "Tacos de porotos negros",
  "Wok de pollo con verduras y arroz",
]

function catalogTable(): string {
  return catalog
    .map((e) => {
      const [min, max] = portionRange(e)
      const tags = e.tags.length > 0 ? e.tags.join(",") : "-"
      const staple = e.staple ? " | staple" : ""
      return `${e.code} | ${e.ingredient} | ${e.packageSize} ${e.unit} | tags: ${tags} | per portion ${min}-${max} ${e.unit}${staple}`
    })
    .join("\n")
}

function mealLine(request: MealRequest): string {
  const eaters = request.attendees.filter((a) => !a.ateOut)
  const blockedTags = new Set(eaters.flatMap((a) => a.restrictions.flatMap((r) => RESTRICTION_TAGS[r])))
  const excluded = new Set(eaters.flatMap((a) => a.excludedCodes))
  const limit = COOK_TIME_MINUTES[request.cookTime]
  const parts = [
    request.key,
    limit === null ? "no time limit" : `max ${limit} min`,
    blockedTags.size > 0 ? `forbidden tags: ${[...blockedTags].join(", ")}` : "no forbidden tags",
  ]
  if (excluded.size > 0) parts.push(`forbidden codes: ${[...excluded].join(", ")}`)
  return `- ${parts.join(" | ")}`
}

function pantryLines(pantry: PantryHint[]): string {
  const lines = pantry
    .map((p) => {
      const entry = getEntry(p.code)
      return entry ? `- ${p.code}: ${p.qty} ${entry.unit}` : null
    })
    .filter((l): l is string => l !== null)
  return lines.length > 0 ? lines.join("\n") : "- (nothing)"
}

/** Instructions to the model are in English; dish names come back in Chilean Spanish. */
export function buildMenuPrompt(input: GenerateInput, retry?: Map<string, ValidationError[]>): string {
  const fixed =
    input.fixed.length > 0 ? input.fixed.map((d) => `- ${d.name}`).join("\n") : "- (none)"

  const sections = [
    "You plan home-cooked weekly meals for a household in Chile.",
    "Return one dish for each meal listed under MEALS, using its exact date and meal.",
    "",
    "RULES",
    "1. Use only ingredient codes from CATALOG. Never invent codes.",
    "2. A dish must not contain any ingredient whose tags appear in that meal's forbidden tags, nor any of its forbidden codes.",
    "3. `minutes` is the total cooking time as a whole number and must not exceed the meal's limit.",
    `4. No dish (by name) may appear more than ${input.maxRepeats} times in the week, counting the FIXED dishes. Use at most ${input.maxRepeats} times each name. A repeated name must use exactly the same ingredients.`,
    "5. `qty` is the amount per single 1.0x portion, in the catalog unit (g, ml or unit), within the per-portion range shown.",
    "- Dish names are in Chilean Spanish, like the examples. Prefer simple Chilean home cooking and variety across the week.",
    "- A dish name may only mention ingredients that are in its own ingredient list (for example, do not call it \"acelga\" if it uses espinaca).",
    "- Prefer ingredients from PANTRY and dishes that share ingredients, so packages get used up.",
    "- Staples (salt, oil, spices) can be used freely but still need a qty.",
    "",
    "EXAMPLE DISHES",
    EXAMPLE_DISHES.join(", "),
    "",
    "CATALOG (code | ingredient | package | tags | per portion range)",
    catalogTable(),
    "",
    "PANTRY (already at home)",
    pantryLines(input.pantry),
    "",
    "FIXED (already planned this week)",
    fixed,
    "",
    "MEALS (date:meal | time limit | restrictions)",
    input.requests.map(mealLine).join("\n"),
  ]

  if (retry && retry.size > 0) {
    sections.push(
      "",
      "PREVIOUS ERRORS (your last answer for these meals broke the rules; fix them)",
      ...[...retry].map(
        ([key, errors]) => `- ${key}: ${errors.map((e) => `rule ${e.rule}: ${e.detail}`).join("; ")}`,
      ),
    )
  }

  return sections.join("\n")
}
