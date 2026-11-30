"use server"

import { and, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

import { getEntry } from "@/lib/catalog"
import { db } from "@/lib/db"
import { alreadyHave } from "@/lib/db/schema"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { ownedActiveWeek } from "@/lib/session"

/** "Ya lo tengo": one row per product and week. Marking twice or unmarking twice is a no-op. */
export async function toggleAlreadyHave(weekId: string, code: string, value: boolean): Promise<{ error: string } | void> {
  if (!getEntry(code) || !(await ownedActiveWeek(weekId))) return { error: PEOPLE_MESSAGES.unexpected }
  if (value) {
    await db.insert(alreadyHave).values({ weekId, productCode: code }).onConflictDoNothing()
  } else {
    await db.delete(alreadyHave).where(and(eq(alreadyHave.weekId, weekId), eq(alreadyHave.productCode, code)))
  }
  revalidatePath("/week/list")
}
