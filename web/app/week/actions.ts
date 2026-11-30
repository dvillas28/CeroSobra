"use server"

import { and, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

import { isMealPast } from "@/lib/dates"
import { db } from "@/lib/db"
import { week, weekMeal } from "@/lib/db/schema"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { requireOwner } from "@/lib/session"
import { MAX_GUESTS, WEEK_START_MESSAGES } from "@/lib/week-builder"

/** Guests of one meal still ahead in the owner's active week (SPEC.md §5.3). */
export async function setGuests(mealId: string, guests: number): Promise<{ error: string } | void> {
  if (!Number.isInteger(guests) || guests < 0 || guests > MAX_GUESTS) return { error: WEEK_START_MESSAGES.guests }
  const { householdId } = await requireOwner()
  const [row] = await db
    .select({ id: weekMeal.id, date: weekMeal.date, meal: weekMeal.meal })
    .from(weekMeal)
    .innerJoin(week, eq(weekMeal.weekId, week.id))
    .where(and(eq(weekMeal.id, mealId), eq(week.householdId, householdId), eq(week.status, "active")))
  if (!row || isMealPast(row, new Date())) return { error: PEOPLE_MESSAGES.unexpected }
  await db.update(weekMeal).set({ guests }).where(eq(weekMeal.id, mealId))
  revalidatePath("/week", "layout")
}
