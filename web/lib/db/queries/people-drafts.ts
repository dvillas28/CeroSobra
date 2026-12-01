import { asc, eq } from "drizzle-orm"

import type { PersonDraft } from "@/components/person-form"
import { db } from "@/lib/db"
import { person } from "@/lib/db/schema"
import { formatFactor } from "@/lib/portion"
import type { Restriction } from "@/lib/types"

/** The household's people as the people editor edits them (first use and Ajustes del hogar). */
export async function loadPeopleDrafts(householdId: string): Promise<PersonDraft[]> {
  const rows = await db
    .select()
    .from(person)
    .where(eq(person.householdId, householdId))
    .orderBy(asc(person.position))
  return rows.map((p) => ({
    key: p.id,
    id: p.id,
    alias: p.alias,
    ageBand: p.ageBand,
    appetite: p.appetite,
    restrictions: p.restrictions as Restriction[],
    excludedCodes: p.excludedCodes,
    // A hand-set portion comes back as typed text ("1,3").
    manualText: p.factorSource === "manual" ? formatFactor(p.portionFactor).replace("×", "") : "",
    ...(p.factorSource === "body" ? { bodyFactor: p.portionFactor } : {}),
  }))
}
