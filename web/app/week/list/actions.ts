"use server"

import { and, eq } from "drizzle-orm"

import { getEntry } from "@/lib/catalog"
import { db } from "@/lib/db"
import { isActiveWeekOf } from "@/lib/db/queries/week"
import { alreadyHave } from "@/lib/db/schema"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { revalidateWeek } from "@/lib/revalidate"
import { authorize } from "@/lib/viewer"

/**
 * "Ya lo tengo": one row per product and week. Marking twice or unmarking twice is a
 * no-op. `token` is the shared link, when it is used from one.
 */
export async function toggleAlreadyHave(
  weekId: string,
  code: string,
  value: boolean,
  token?: string,
): Promise<{ error: string } | void> {
  const viewer = await authorize(token, "mark_have")
  if ("error" in viewer) return viewer
  if (!getEntry(code) || !(await isActiveWeekOf(viewer.householdId, weekId))) return { error: PEOPLE_MESSAGES.unexpected }
  if (value) {
    await db.insert(alreadyHave).values({ weekId, productCode: code }).onConflictDoNothing()
  } else {
    await db.delete(alreadyHave).where(and(eq(alreadyHave.weekId, weekId), eq(alreadyHave.productCode, code)))
  }
  revalidateWeek()
}
