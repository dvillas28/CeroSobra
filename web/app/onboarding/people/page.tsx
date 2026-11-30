import { asc, eq } from "drizzle-orm"
import type { Metadata } from "next"

import { PeopleEditor } from "@/components/people-editor"
import type { PersonDraft } from "@/components/person-form"
import { db } from "@/lib/db"
import { person } from "@/lib/db/schema"
import { formatFactor } from "@/lib/portion"
import { requireOwner } from "@/lib/session"
import type { Restriction } from "@/lib/types"

export const metadata: Metadata = { title: "Personas · CeroSobra" }

export default async function Page() {
  const { householdId } = await requireOwner()
  const rows = await db
    .select()
    .from(person)
    .where(eq(person.householdId, householdId))
    .orderBy(asc(person.position))

  const initial: PersonDraft[] = rows.map((p) => ({
    key: p.id,
    id: p.id,
    alias: p.alias,
    ageBand: p.ageBand,
    appetite: p.appetite,
    restrictions: p.restrictions as Restriction[],
    excludedCodes: p.excludedCodes,
    // A hand-set portion comes back as typed text ("1,3").
    manualText: p.factorSource === "manual" ? formatFactor(p.portionFactor).replace("×", "") : "",
  }))

  return (
    <main className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-display">¿Quiénes comen en tu casa?</h1>
        <p className="max-w-[65ch] text-body-lg text-muted-foreground">
          Usa un alias, no hace falta el nombre real. La porción de cada persona ajusta las cantidades
          de la lista.
        </p>
      </div>
      <PeopleEditor initial={initial} />
    </main>
  )
}
