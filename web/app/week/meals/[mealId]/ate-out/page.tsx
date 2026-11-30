import { ArrowLeft, Plane } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { AteOutForm } from "@/components/ate-out-form"
import { buttonVariants } from "@/components/ui/button"
import { formatDayLong, todayInChile } from "@/lib/dates"
import { loadOwnedMeal } from "@/lib/db/queries/week"
import { MEAL_LABELS } from "@/lib/labels"
import { requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Comí afuera · CeroSobra" }

export default async function Page(props: PageProps<"/week/meals/[mealId]/ate-out">) {
  const { mealId } = await props.params
  const { householdId } = await requireOwner()
  const owned = await loadOwnedMeal(householdId, mealId)
  if (!owned || !owned.meal.dish || owned.meal.state === "moved" || owned.meal.attendees.length === 0) notFound()
  const { meal } = owned
  const today = meal.date === todayInChile(new Date())

  return (
    <main className="flex max-w-[720px] flex-col gap-6">
      <Link href="/week" className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
        <ArrowLeft aria-hidden />
        Volver
      </Link>
      <h1 className="flex items-center gap-3 text-display">
        <Plane className="size-8 stroke-[1.75]" aria-hidden />
        Comí afuera
      </h1>

      <section className="flex flex-col gap-1 rounded-lg border border-border bg-card p-4 md:p-6">
        <h2 className="text-dish">{meal.dish!.name}</h2>
        <p className="text-base text-muted-foreground">
          {today ? "Hoy, " : ""}
          {formatDayLong(meal.date)} · {MEAL_LABELS[meal.meal]}
        </p>
      </section>

      <section className="rounded-lg border border-border bg-card p-4 md:p-6">
        <AteOutForm mealId={meal.id} attendees={meal.attendees} />
      </section>
    </main>
  )
}
