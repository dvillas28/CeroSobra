import { CircleAlert, Clock, Repeat } from "lucide-react"

import Link from "next/link"

import { Button, buttonVariants } from "@/components/ui/button"
import { PendingTag } from "@/components/week-meal-row"
import type { WeekMealView } from "@/lib/db/queries/week"
import { MEAL_LABELS } from "@/lib/labels"
import type { Meal } from "@/lib/types"
import { cn } from "@/lib/utils"

const NOBODY: Record<Meal, string> = { lunch: "Nadie almuerza en casa", dinner: "Nadie cena en casa" }

export type SlotView =
  | { kind: "meal"; meal: WeekMealView; repeated: boolean; past: boolean }
  | { kind: "empty"; meal: Meal }
  | { kind: "past"; meal: Meal }

/** DESIGN.md §6.2. `heading` is the day and meal ("lun 30 nov, almuerzo") for the phone layout. */
export function MealCard({
  slot,
  today,
  heading,
  canChangeDish,
}: {
  slot: SlotView
  today: boolean
  heading?: string
  canChangeDish: boolean
}) {
  if (slot.kind !== "meal") {
    return (
      <div className="flex min-h-28 flex-col justify-center gap-1 rounded-lg border border-dashed border-input bg-muted p-3 text-base text-muted-foreground">
        {heading && <p className="text-sm">{heading}</p>}
        <p>{slot.kind === "empty" ? NOBODY[slot.meal] : "Ya pasó"}</p>
      </div>
    )
  }

  const { meal, repeated, past } = slot
  const eaters = meal.attendees.filter((a) => !a.ateOut)
  const nobody = eaters.length === 0 && meal.guests === 0

  // A meal whose dish moved, or where everybody ate out before buying, has no dish to show.
  if (meal.state === "moved" || (nobody && !meal.dish)) {
    return (
      <div className="flex min-h-28 flex-col justify-center gap-1 rounded-lg border border-dashed border-input bg-muted p-3 text-base text-muted-foreground">
        {heading && <p className="text-sm">{heading}</p>}
        <p>{meal.state === "moved" ? "El plato se corrió a otra comida" : NOBODY[meal.meal]}</p>
      </div>
    )
  }
  const pending = meal.state === "pending"

  return (
    <article
      className={cn(
        "flex h-full flex-col gap-2 rounded-lg bg-card p-3",
        today ? "border-2 border-primary" : "border border-border",
        pending && "border-l-4 border-l-pendiente",
        past && "text-muted-foreground",
      )}
    >
      <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
        {today && <span className="font-bold text-secondary-foreground">Hoy</span>}
        {heading ?? <span className="sr-only">{MEAL_LABELS[meal.meal]}</span>}
        {meal.dish && (
          <span className="flex items-center gap-1 tabular-nums">
            <Clock className="size-4 stroke-[1.75]" aria-hidden />
            {meal.dish.minutes} min
          </span>
        )}
      </p>

      {meal.dish ? (
        <h3 className="text-dish break-words hyphens-auto text-pretty">{meal.dish.name}</h3>
      ) : (
        <p className="flex items-start gap-1.5 text-base text-destructive">
          <CircleAlert className="mt-1 size-4 shrink-0 stroke-[1.75]" aria-hidden />
          Sin plato todavía.
        </p>
      )}

      {pending && <PendingTag />}

      {repeated && !pending && (
        <span className="flex w-fit flex-wrap items-center gap-1 rounded-sm border border-input px-2 py-0.5 text-sm text-muted-foreground">
          <Repeat className="size-4 stroke-[1.75]" aria-hidden />
          Mismo plato
        </span>
      )}

      {(eaters.length > 0 || meal.guests > 0) && (
        <ul className="flex flex-wrap gap-1" aria-label="Quiénes comen">
          {eaters.map((a) => (
            <li key={a.personId} className="rounded-full border border-input px-2 py-0.5 text-sm">
              {a.alias}
            </li>
          ))}
          {meal.guests > 0 && (
            <li className="rounded-full border border-input px-2 py-0.5 text-sm">
              {meal.guests} {meal.guests === 1 ? "invitado" : "invitados"}
            </li>
          )}
        </ul>
      )}

      {!past && meal.state === "planned" && (eaters.length > 0 || meal.guests > 0) && (
        canChangeDish ? (
          <Link
            href={`/week/meals/${meal.id}/change?from=menu`}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "mt-auto h-auto min-h-9 w-full max-w-48 py-1.5 whitespace-normal",
            })}
          >
            Cambiar plato
          </Link>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="mt-auto h-auto min-h-9 w-full max-w-48 py-1.5 whitespace-normal"
            disabled
          >
            Cambiar plato
          </Button>
        )
      )}
    </article>
  )
}
