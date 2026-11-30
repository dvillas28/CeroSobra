"use server"

import { and, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

import { db } from "@/lib/db"
import { week } from "@/lib/db/schema"
import { runMenuBuild } from "@/lib/menu-build"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { requireOwner } from "@/lib/session"

/** "Volver a armar el menú": tries again only the meals that have no dish. */
export async function buildMenu(weekId: string): Promise<{ error: string } | void> {
  const { householdId } = await requireOwner()
  const [owned] = await db
    .select({ id: week.id })
    .from(week)
    .where(and(eq(week.id, weekId), eq(week.householdId, householdId), eq(week.status, "active")))
  if (!owned) return { error: PEOPLE_MESSAGES.unexpected }
  try {
    await runMenuBuild(householdId, weekId)
  } catch (error) {
    console.error("Menu build failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  revalidatePath("/week/menu")
}
