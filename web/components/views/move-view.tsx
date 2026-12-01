import { ArrowLeft, CalendarClock, TriangleAlert } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { MoveDishForm, type MoveOption } from "@/components/move-dish-form"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { buttonVariants } from "@/components/ui/button"
import { tokenOf, type ViewContext } from "@/components/views/context"
import { getEntry } from "@/lib/catalog"
import { formatDayLong } from "@/lib/dates"
import { loadOwnedMeal } from "@/lib/db/queries/week"
import { MEAL_LABELS } from "@/lib/labels"
import { applyMove, moveOptions } from "@/lib/reschedule"

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function listWords(words: string[]): string {
  return words.length <= 1 ? (words[0] ?? "") : `${words.slice(0, -1).join(", ")} y ${words.at(-1)}`
}

/** "¿A qué comida lo corres?" (wireframe 7). */
export async function MoveView({ ctx, mealId }: { ctx: ViewContext; mealId: string }) {
  const owned = await loadOwnedMeal(ctx.viewer.householdId, mealId)
  if (!owned || owned.meal.state !== "pending" || !owned.meal.dish) notFound()
  const { meal, state } = owned
  const dish = meal.dish!
  const now = new Date()

  const options: MoveOption[] = moveOptions(meal, state.meals, now).map((target) => {
    const preview = applyMove(state.meals, meal.id, target.id, now)
    const hint =
      preview.toNextWeek.length > 0
        ? `${preview.toNextWeek[0].name} pasa a la semana siguiente`
        : target.dish
          ? "los platos que siguen se corren una comida"
          : null
    return { id: target.id, label: `${capitalize(formatDayLong(target.date))}, ${MEAL_LABELS[target.meal]}`, hint }
  })
  const perishables = [
    ...new Set(
      dish.ingredients
        .map((i) => getEntry(i.code))
        .filter((e) => e?.perishable)
        .map((e) => e!.ingredient.toLowerCase()),
    ),
  ]

  return (
    <main className="flex max-w-[720px] flex-col gap-6">
      <Link href={ctx.base} className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
        <ArrowLeft aria-hidden />
        Volver
      </Link>
      <h1 className="flex items-center gap-3 text-display">
        <CalendarClock className="size-8 stroke-[1.75]" aria-hidden />
        El plato quedó pendiente
      </h1>
      <p className="text-body-lg">
        <strong>{dish.name}</strong> no se cocinó en su comida. Sus ingredientes ya están en casa, así que no se
        vuelven a comprar.
      </p>

      {perishables.length > 0 && (
        <Alert variant="warning">
          <TriangleAlert aria-hidden />
          <AlertDescription>
            Lleva {listWords(perishables)}, {perishables.length === 1 ? "que es perecible" : "que son perecibles"}. Te
            conviene correrlo a una comida cercana.
          </AlertDescription>
        </Alert>
      )}

      <section className="rounded-lg border border-border bg-card p-4 md:p-6">
        {options.length > 0 ? (
          <MoveDishForm
            weekId={state.week.id}
            version={state.week.version}
            pendingId={meal.id}
            options={options}
            base={ctx.base}
            token={tokenOf(ctx)}
          />
        ) : (
          <div className="flex flex-col items-start gap-4">
            <p className="text-base">
              {dish.name} no cabe en ninguna comida que queda. Pasará a la semana siguiente y entrará primero.
            </p>
            <Link href={ctx.base} className={buttonVariants()}>
              Ir a Mi semana
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}
