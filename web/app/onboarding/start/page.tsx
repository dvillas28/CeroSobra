import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { StartWeekForm } from "@/components/start-week-form"
import { todayInChile } from "@/lib/dates"
import { loadMaxRepeats, loadPeople, loadRoutine } from "@/lib/db/queries/household"
import { findActiveWeekId } from "@/lib/db/queries/week"
import { requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Inicio de la semana · CeroSobra" }

export default async function Page() {
  const { householdId } = await requireOwner()
  if (await findActiveWeekId(householdId)) redirect("/week")
  const people = await loadPeople(householdId)
  if (people.length === 0) redirect("/onboarding/people")
  const routine = await loadRoutine(householdId, people.map((p) => p.personId))
  if (!routine) redirect("/onboarding/routine")
  const maxRepeats = await loadMaxRepeats(householdId)

  return (
    <main className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-display">¿Desde qué día armamos la semana?</h1>
        <p className="max-w-[65ch] text-body-lg text-muted-foreground">
          El menú cubre 7 días desde la fecha que elijas. Las comidas que ya pasaron no se incluyen.
        </p>
      </div>
      <StartWeekForm
        people={people}
        routine={routine}
        today={todayInChile(new Date())}
        initialMaxRepeats={maxRepeats}
      />
    </main>
  )
}
