import { asc, eq, sql } from "drizzle-orm"

import { db } from "@/lib/db"
import { recipe } from "@/lib/db/schema"
import { normalizeDishName } from "@/lib/menu-validate"
import type { Dish } from "@/lib/types"

/**
 * Saves dishes in the household recipe book, one per normalized name, and
 * returns their ids by normalized name. A name that already exists keeps its
 * id and takes the newly validated minutes and ingredients.
 */
export async function saveRecipes(householdId: string, dishes: Dish[]): Promise<Map<string, string>> {
  const byName = new Map<string, Dish>()
  for (const d of dishes) {
    const name = normalizeDishName(d.name)
    if (!byName.has(name)) byName.set(name, d)
  }
  if (byName.size === 0) return new Map()

  const rows = await db
    .insert(recipe)
    .values(
      [...byName].map(([normalizedName, d]) => ({
        householdId,
        name: d.name.trim(),
        normalizedName,
        minutes: d.minutes,
        ingredients: d.ingredients,
      })),
    )
    .onConflictDoUpdate({
      target: [recipe.householdId, recipe.normalizedName],
      set: {
        name: sql`excluded.name`,
        minutes: sql`excluded.minutes`,
        ingredients: sql`excluded.ingredients`,
      },
    })
    .returning({ id: recipe.id, normalizedName: recipe.normalizedName })
  return new Map(rows.map((r) => [r.normalizedName, r.id]))
}

/** The household recipe book, by name. */
export async function loadRecipes(householdId: string): Promise<(Dish & { id: string })[]> {
  const rows = await db.select().from(recipe).where(eq(recipe.householdId, householdId)).orderBy(asc(recipe.name))
  return rows.map((r) => ({ id: r.id, name: r.name, minutes: r.minutes, ingredients: r.ingredients }))
}
