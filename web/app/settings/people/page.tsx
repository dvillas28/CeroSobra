import type { Metadata } from "next"

import { PeopleEditor } from "@/components/people-editor"
import { loadPeopleDrafts } from "@/lib/db/queries/people-drafts"
import { requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Personas · Ajustes del hogar · CeroSobra" }

export default async function Page() {
  const { householdId } = await requireOwner()
  const initial = await loadPeopleDrafts(householdId)

  return (
    <main className="flex max-w-[720px] flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-display">¿Quiénes comen en tu casa?</h1>
        <p className="max-w-[65ch] text-body-lg text-muted-foreground">
          Usa un alias, no hace falta el nombre real. La porción de cada persona ajusta las cantidades de la lista.
        </p>
      </div>
      <PeopleEditor initial={initial} place="settings" />
    </main>
  )
}
