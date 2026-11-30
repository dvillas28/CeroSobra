"use server"

import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"

import { db } from "@/lib/db"
import { household } from "@/lib/db/schema"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { requireOwner } from "@/lib/session"
import { WEEK_START_MESSAGES } from "@/lib/week-builder"

/** "Guardar máximo de repeticiones" (1 to 7); the menu uses it from the next build or change. */
export async function saveMaxRepeats(maxRepeats: number): Promise<{ error: string } | void> {
  if (!Number.isInteger(maxRepeats) || maxRepeats < 1 || maxRepeats > 7) {
    return { error: WEEK_START_MESSAGES.maxRepeats }
  }
  const { householdId } = await requireOwner()
  try {
    await db.update(household).set({ maxRepeats }).where(eq(household.id, householdId))
  } catch {
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  redirect("/settings?saved=repeats")
}
