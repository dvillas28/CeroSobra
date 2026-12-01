import { ArrowLeft, Plane } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { AteOutForm } from "@/components/ate-out-form"
import { buttonVariants } from "@/components/ui/button"
import { tokenOf, type ViewContext } from "@/components/views/context"
import { formatDayLong, todayInChile } from "@/lib/dates"
import { loadOwnedMeal } from "@/lib/db/queries/week"
import { MEAL_LABELS } from "@/lib/labels"
import { toSharedAttendees } from "@/lib/shared-view"

/** Comí afuera (wireframe 7). */
export async function AteOutView({ ctx, mealId }: { ctx: ViewContext; mealId: string }) {
  const owned = await loadOwnedMeal(ctx.viewer.householdId, mealId)
  if (!owned || !owned.meal.dish || owned.meal.state === "moved" || owned.meal.attendees.length === 0) notFound()
  const { meal } = owned
  const today = meal.date === todayInChile(new Date())

  return (
    <main className="flex max-w-[720px] flex-col gap-6">
      <Link href={ctx.base} className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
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
        <AteOutForm mealId={meal.id} attendees={toSharedAttendees(meal.attendees)} token={tokenOf(ctx)} />
      </section>
    </main>
  )
}
