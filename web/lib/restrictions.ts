import { getEntry } from "@/lib/catalog"
import type { Attendee, CookTime, Dish, Restriction, Tag } from "@/lib/types"

const VEGETARIAN: Tag[] = ["meat", "pork", "fish", "shellfish"]

/** Catalog tags each restriction or allergy blocks. */
export const RESTRICTION_TAGS: Record<Restriction, Tag[]> = {
  vegetarian: VEGETARIAN,
  vegan: [...VEGETARIAN, "egg", "lactose"],
  gluten_free: ["gluten"],
  lactose_free: ["lactose"],
  no_pork: ["pork"],
  peanut: ["peanut"],
  tree_nuts: ["tree_nuts"],
  shellfish: ["shellfish"],
  fish: ["fish"],
  egg: ["egg"],
  soy: ["soy"],
}

export const RESTRICTIONS = Object.keys(RESTRICTION_TAGS) as Restriction[]

/** Maximum minutes per cook time; relaxed has no limit. */
export const COOK_TIME_MINUTES: Record<CookTime, number | null> = {
  quick: 20,
  normal: 45,
  relaxed: null,
}

/** Codes in the dish that clash with the attendee's restrictions or excluded foods. */
export function dishConflicts(
  dish: Dish,
  attendee: Pick<Attendee, "restrictions" | "excludedCodes">,
): string[] {
  const blocked = new Set(attendee.restrictions.flatMap((r) => RESTRICTION_TAGS[r]))
  const excluded = new Set(attendee.excludedCodes)
  const conflicts = new Set<string>()
  for (const { code } of dish.ingredients) {
    const tags = getEntry(code)?.tags ?? []
    if (excluded.has(code) || tags.some((t) => blocked.has(t))) conflicts.add(code)
  }
  return [...conflicts]
}
