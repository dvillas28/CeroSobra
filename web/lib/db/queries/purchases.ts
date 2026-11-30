import { desc, eq, sql } from "drizzle-orm"

import { db } from "@/lib/db"
import { loadWeekState, type WeekState } from "@/lib/db/queries/week"
import { purchase } from "@/lib/db/schema"
import { canonicalItems, type PurchaseItem } from "@/lib/purchases"
import { buildShoppingList, type ShoppingList } from "@/lib/shopping-list"

export type PurchaseRow = typeof purchase.$inferSelect

export async function loadPurchases(weekId: string): Promise<PurchaseRow[]> {
  return db.select().from(purchase).where(eq(purchase.weekId, weekId)).orderBy(desc(purchase.createdAt))
}

/** The week, its purchases and the shopping list computed from both. */
export async function loadShoppingList(
  weekId: string,
  now: Date = new Date(),
): Promise<{ state: WeekState; purchases: PurchaseRow[]; list: ShoppingList }> {
  const [state, purchases] = await Promise.all([loadWeekState(weekId), loadPurchases(weekId)])
  const coveredIds = new Set(purchases.flatMap((p) => p.mealIds))
  const list = buildShoppingList({
    meals: state.meals,
    now,
    alreadyHave: state.alreadyHave,
    // What is at home across weeks (pantry.ts) arrives with the week tracking phase (APP-07).
    pantry: new Map(),
    covered: (mealId) => coveredIds.has(mealId),
  })
  return { state, purchases, list }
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
