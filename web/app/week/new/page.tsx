import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { StartWeekForm } from "@/components/start-week-form"
import { addDays, todayInChile } from "@/lib/dates"
import { loadMaxRepeats, loadPeople, loadRoutine } from "@/lib/db/queries/household"
import { findActiveWeekId, loadWeekState } from "@/lib/db/queries/week"
import { requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Semana siguiente · CeroSobra" }

export default async function Page() {
  const { householdId } = await requireOwner()
  const weekId = await findActiveWeekId(householdId)
  if (!weekId) redirect("/onboarding/start")
  const people = await loadPeople(householdId)
  const routine = await loadRoutine(householdId, people.map((p) => p.personId))
  if (people.length === 0 || !routine) redirect("/settings")
  const [{ week, meals }, maxRepeats] = await Promise.all([loadWeekState(weekId), loadMaxRepeats(householdId)])

  const today = todayInChile(new Date())
  const afterCurrent = addDays(week.start, 7)
  const pendingCount = meals.filter((m) => m.state === "pending" && m.dish).length

  return (
    <main className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-display">¿Desde qué día armamos la semana siguiente?</h1>
        <p className="max-w-[65ch] text-body-lg text-muted-foreground">
          El menú cubre 7 días desde la fecha que elijas. Los platos pendientes entran primero y lo que sobró en casa se
          usa antes de comprar.
        </p>
      </div>
      <StartWeekForm
        mode="next"
        people={people}
        routine={routine}
        today={today}
        initialStart={afterCurrent > today ? afterCurrent : today}
        earliest={afterCurrent}
        initialMaxRepeats={maxRepeats}
        pendingCount={pendingCount}
      />
    </main>
  )
}
