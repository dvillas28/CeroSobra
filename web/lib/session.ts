import { and, eq } from "drizzle-orm"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { household, person, purchase, routineSlot, week } from "@/lib/db/schema"

export async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

/**
 * The signed-in owner and their household, created on first use. Without a
 * session it redirects to /sign-in. Every owner page and Server Action starts here.
 */
export async function requireOwner(): Promise<{ userId: string; householdId: string }> {
  const session = await getSession()
  if (!session) redirect("/sign-in")
  const userId = session.user.id

  const [created] = await db
    .insert(household)
    .values({ ownerUserId: userId })
    .onConflictDoNothing({ target: household.ownerUserId })
    .returning({ id: household.id })
  if (created) return { userId, householdId: created.id }

  const [existing] = await db
    .select({ id: household.id })
    .from(household)
    .where(eq(household.ownerUserId, userId))
  return { userId, householdId: existing.id }
}

export type OwnerRoute = "/onboarding/people" | "/onboarding/routine" | "/onboarding/start" | "/week/menu" | "/week"

/** The first step the household has not finished yet. Mi semana is home once the week has a purchase. */
export async function nextOwnerRoute(householdId: string): Promise<OwnerRoute> {
  const [people, slots, active] = await Promise.all([
    db.select({ id: person.id }).from(person).where(eq(person.householdId, householdId)).limit(1),
    db
      .select({ weekday: routineSlot.weekday })
      .from(routineSlot)
      .where(eq(routineSlot.householdId, householdId))
      .limit(1),
    db
      .select({ id: week.id })
      .from(week)
      .where(and(eq(week.householdId, householdId), eq(week.status, "active")))
      .limit(1),
  ])
  if (people.length === 0) return "/onboarding/people"
  if (slots.length === 0) return "/onboarding/routine"
  if (active.length === 0) return "/onboarding/start"
  const [bought] = await db.select({ id: purchase.id }).from(purchase).where(eq(purchase.weekId, active[0].id)).limit(1)
  return bought ? "/week" : "/week/menu"
}

/** The signed-in owner's active week with this id, or null if it is not theirs or is closed. */
export async function ownedActiveWeek(weekId: string): Promise<string | null> {
  const { householdId } = await requireOwner()
  const [owned] = await db
    .select({ id: week.id })
    .from(week)
    .where(and(eq(week.id, weekId), eq(week.householdId, householdId), eq(week.status, "active")))
  return owned?.id ?? null
}
