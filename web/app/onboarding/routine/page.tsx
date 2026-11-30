import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { RoutineGrid } from "@/components/routine-grid"
import { addDays, formatDay, todayInChile, weekDates, weekdayOf } from "@/lib/dates"
import { loadPeople, loadRoutine } from "@/lib/db/queries/household"
import { requireOwner } from "@/lib/session"
import { fullRoutine } from "@/lib/week-builder"

export const metadata: Metadata = { title: "Rutina · CeroSobra" }

export default async function Page() {
  const { householdId } = await requireOwner()
  const people = await loadPeople(householdId)
  if (people.length === 0) redirect("/onboarding/people")
  const ids = people.map((p) => p.personId)
  const routine = (await loadRoutine(householdId, ids)) ?? fullRoutine(ids)

  // Each column shows its date in the coming week, starting on Monday.
  const today = todayInChile(new Date())
  const monday = addDays(today, (7 - weekdayOf(today)) % 7)
  const dayLabels = weekDates(monday).map(formatDay)

  return (
    <main data-wide className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-display">¿Quién come en casa cada día?</h1>
        <p className="max-w-[65ch] text-body-lg text-muted-foreground">
          Marca las comidas que cada persona hace en casa y cuánto tiempo tienen para cocinar. Lo
          configuras una vez; si un día cambia el plan, usa &quot;Comí afuera&quot;.
        </p>
        <p className="max-w-[65ch] text-base text-muted-foreground">
          Planificamos almuerzo y cena. El desayuno y la once no entran en la lista.
        </p>
      </div>
      <RoutineGrid
        people={people.map((p) => ({ id: p.personId, alias: p.alias }))}
        initial={routine}
        dayLabels={dayLabels}
      />
    </main>
  )
}
