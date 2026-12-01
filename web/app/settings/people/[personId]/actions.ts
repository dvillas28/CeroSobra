"use server"

import { and, eq, inArray, isNull } from "drizzle-orm"
import { redirect } from "next/navigation"

import { db } from "@/lib/db"
import { loadPersonWithBodyData } from "@/lib/db/queries/household"
import { household, person, personBodyData } from "@/lib/db/schema"
import { MAX_MANUAL_FACTOR, MIN_MANUAL_FACTOR, PEOPLE_MESSAGES } from "@/lib/people"
import { type BodyData, bodyFactor, validateBodyData } from "@/lib/portion"
import { revalidateWeek } from "@/lib/revalidate"
import { authorize } from "@/lib/viewer"

/**
 * "Guardar porción". Without consent, `body` never leaves the browser: only the
 * factor arrives, and any body data stored before is deleted. With consent, the data
 * is stored and the factor is computed again here. `adjusted` = set by hand.
 */
export async function saveBodyFactor(
  personId: string,
  input: { factor: number; adjusted: boolean; body?: BodyData; consent: boolean },
): Promise<{ error: string } | void> {
  const viewer = await authorize(undefined, "view_body_data")
  if ("error" in viewer) return viewer
  const row = await loadPersonWithBodyData(viewer.householdId, personId)
  if (!row) return { error: PEOPLE_MESSAGES.unexpected }
  const alias = row.person.alias

  let factor = input.factor
  let body: BodyData | null = null
  if (input.consent) {
    const invalid = validateBodyData(input.body ?? {})
    if (invalid) return { error: invalid }
    const b = input.body!
    body = { weightKg: b.weightKg, heightCm: b.heightCm, age: Math.round(b.age), sex: b.sex, activity: b.activity }
    if (!input.adjusted) factor = bodyFactor(body)
  }
  if (!Number.isFinite(factor) || factor < MIN_MANUAL_FACTOR || factor > MAX_MANUAL_FACTOR) {
    return { error: PEOPLE_MESSAGES.manualRange(alias) }
  }

  try {
    await db.batch([
      db
        .update(person)
        .set({ portionFactor: factor, factorSource: input.adjusted ? "manual" : "body" })
        .where(eq(person.id, personId)),
      body
        ? db
            .insert(personBodyData)
            .values({ personId, ...body })
            .onConflictDoUpdate({ target: personBodyData.personId, set: body })
        : db.delete(personBodyData).where(eq(personBodyData.personId, personId)),
      ...(body
        ? [
            db
              .update(household)
              .set({ bodyDataConsentAt: new Date() })
              .where(and(eq(household.id, viewer.householdId), isNull(household.bodyDataConsentAt))),
          ]
        : []),
    ])
  } catch (error) {
    console.error("Save body factor failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  revalidateWeek()
  redirect(`/settings/people/${personId}?saved=${Date.now()}`)
}

/** "Borrar sus datos del cuerpo": the row goes, the portion stays. */
export async function deleteBodyData(personId: string): Promise<{ error: string } | void> {
  const viewer = await authorize(undefined, "view_body_data")
  if ("error" in viewer) return viewer
  const row = await loadPersonWithBodyData(viewer.householdId, personId)
  if (!row) return { error: PEOPLE_MESSAGES.unexpected }
  try {
    await db.delete(personBodyData).where(eq(personBodyData.personId, personId))
  } catch (error) {
    console.error("Delete body data failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  redirect(`/settings/people/${personId}?deleted=${Date.now()}`)
}

/** "Retirar consentimiento": deletes every person's body data and the consent date. */
export async function withdrawConsent(): Promise<{ error: string } | void> {
  const viewer = await authorize(undefined, "view_body_data")
  if ("error" in viewer) return viewer
  const people = await db.select({ id: person.id }).from(person).where(eq(person.householdId, viewer.householdId))
  try {
    await db.batch([
      db.update(household).set({ bodyDataConsentAt: null }).where(eq(household.id, viewer.householdId)),
      ...(people.length > 0
        ? [
            db.delete(personBodyData).where(
              inArray(
                personBodyData.personId,
                people.map((p) => p.id),
              ),
            ),
          ]
        : []),
    ])
  } catch (error) {
    console.error("Withdraw consent failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  redirect("/settings?saved=consent")
}
