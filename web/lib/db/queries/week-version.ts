import { and, eq, sql } from "drizzle-orm"

import { db } from "@/lib/db"
import { week } from "@/lib/db/schema"
import { StaleWeekError } from "@/lib/reschedule"

/**
 * Claims the next version of the week: only one of two edits made from the same
 * version gets through (design §5.10). Throws StaleWeekError for the other one.
 */
export async function claimWeekVersion(weekId: string, version: number): Promise<void> {
  const rows = await db
    .update(week)
    .set({ version: sql`${week.version} + 1` })
    .where(and(eq(week.id, weekId), eq(week.version, version), eq(week.status, "active")))
    .returning({ id: week.id })
  if (rows.length === 0) throw new StaleWeekError()
}
