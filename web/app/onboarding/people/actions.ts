"use server"

import { and, eq, inArray } from "drizzle-orm"
import { redirect } from "next/navigation"

import { db } from "@/lib/db"
import { person } from "@/lib/db/schema"
import { PEOPLE_MESSAGES, type PersonInput, resolveFactor, validatePeople } from "@/lib/people"
import { requireOwner } from "@/lib/session"

/**
 * Saves the household's people. Existing people are updated (so their routine
 * stays), new ones inserted and removed ones deleted, all in one batch.
 */
export async function savePeople(
  people: PersonInput[],
  place: "onboarding" | "settings" = "onboarding",
): Promise<{ error: string } | void> {
  const { householdId } = await requireOwner()

  const invalid = validatePeople(people)
  if (invalid) return { error: invalid }

  const existing = await db
    .select({ id: person.id })
    .from(person)
    .where(eq(person.householdId, householdId))
  const existingIds = new Set(existing.map((p) => p.id))
  const keptIds = new Set(people.flatMap((p) => (p.id && existingIds.has(p.id) ? [p.id] : [])))
  const removedIds = [...existingIds].filter((id) => !keptIds.has(id))

  const queries = people.map((p, position) => {
    const { factor, source } = resolveFactor(p)
    const values = {
      alias: p.alias.trim(),
      ageBand: p.ageBand,
      appetite: p.appetite,
      portionFactor: factor,
      factorSource: source,
      restrictions: [...new Set(p.restrictions)],
      excludedCodes: [...new Set(p.excludedCodes)],
      position,
    }
    return p.id && keptIds.has(p.id)
      ? db
          .update(person)
          .set(values)
          .where(and(eq(person.id, p.id), eq(person.householdId, householdId)))
      : db.insert(person).values({ ...values, householdId })
  })
  const removal =
    removedIds.length > 0
      ? [db.delete(person).where(and(eq(person.householdId, householdId), inArray(person.id, removedIds)))]
      : []

  try {
    const [first, ...rest] = [...removal, ...queries]
    await db.batch([first, ...rest])
  } catch {
    return { error: PEOPLE_MESSAGES.unexpected }
  }

  redirect(place === "settings" ? "/settings?saved=people" : "/onboarding/routine")
}
