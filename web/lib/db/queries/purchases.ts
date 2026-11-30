import { asc, desc, eq, inArray, sql } from "drizzle-orm"

import { db } from "@/lib/db"
import { loadWeekState, type WeekState } from "@/lib/db/queries/week"
import { purchase, week } from "@/lib/db/schema"
import { computePantry, type PantryWeek } from "@/lib/pantry"
import { canonicalItems, type PurchaseItem } from "@/lib/purchases"
import { buildShoppingList, type ShoppingList } from "@/lib/shopping-list"

export type PurchaseRow = typeof purchase.$inferSelect

export async function loadPurchases(weekId: string): Promise<PurchaseRow[]> {
  return db.select().from(purchase).where(eq(purchase.weekId, weekId)).orderBy(desc(purchase.createdAt))
}

/** Every week of the household, oldest first, with its meals and purchases (pantry.ts). */
export async function loadPantryInput(householdId: string): Promise<PantryWeek[]> {
  const weeks = await db
    .select({ id: week.id, start: week.startDate })
    .from(week)
    .where(eq(week.householdId, householdId))
    .orderBy(asc(week.startDate))
  if (weeks.length === 0) return []
  const [states, purchases] = await Promise.all([
    Promise.all(weeks.map((w) => loadWeekState(w.id))),
    db
      .select()
      .from(purchase)
      .where(
        inArray(
          purchase.weekId,
          weeks.map((w) => w.id),
        ),
      ),
  ])
  return weeks.map((w, i) => ({
    start: w.start,
    meals: states[i].meals,
    purchases: purchases.filter((p) => p.weekId === w.id).map((p) => ({ items: p.items, mealIds: p.mealIds })),
  }))
}

/** What is at home now for the household, per product code. */
export async function loadPantry(householdId: string, now: Date = new Date()): Promise<Map<string, number>> {
  return computePantry(await loadPantryInput(householdId), now)
}

/**
 * The week, its purchases and the shopping list computed from both and from what
 * is at home: after buying, the next cart brings only what is missing.
 */
export async function loadShoppingList(
  weekId: string,
  now: Date = new Date(),
): Promise<{ state: WeekState; purchases: PurchaseRow[]; list: ShoppingList; pantry: Map<string, number> }> {
  const [state, purchases, [owner]] = await Promise.all([
    loadWeekState(weekId),
    loadPurchases(weekId),
    db.select({ householdId: week.householdId }).from(week).where(eq(week.id, weekId)),
  ])
  const pantry = await loadPantry(owner.householdId, now)
  const coveredIds = new Set(purchases.flatMap((p) => p.mealIds))
  const list = buildShoppingList({
    meals: state.meals,
    now,
    alreadyHave: state.alreadyHave,
    pantry,
    covered: (mealId) => coveredIds.has(mealId),
  })
  return { state, purchases, list, pantry }
}

/**
 * Saves a purchase unless the week's last one has the same items, and returns the
 * week's last purchase either way. The batch runs as one transaction and takes a lock
 * per week first, so two clicks in a row on "Armar carrito en Jumbo" save one row.
 */
export async function recordPurchase(input: {
  weekId: string
  items: PurchaseItem[]
  url: string
  mealIds: string[]
}): Promise<PurchaseRow> {
  const items = JSON.stringify(canonicalItems(input.items))
  const mealIds = JSON.stringify(input.mealIds)
  await db.batch([
    db.execute(sql`select pg_advisory_xact_lock(hashtext(${input.weekId}))`),
    db.execute(sql`
      insert into purchase (week_id, items, url, meal_ids)
      select ${input.weekId}, ${items}::jsonb, ${input.url}, ${mealIds}::jsonb
      where not exists (
        select 1 from (
          select items from purchase where week_id = ${input.weekId}
          order by created_at desc limit 1
        ) last
        where last.items = ${items}::jsonb
      )
    `),
  ])
  const [last] = await db
    .select()
    .from(purchase)
    .where(eq(purchase.weekId, input.weekId))
    .orderBy(desc(purchase.createdAt))
    .limit(1)
  return last
}
