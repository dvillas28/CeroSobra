import { CalendarClock, Repeat, User } from "lucide-react"
import Link from "next/link"

import { GuestsStepper } from "@/components/guests-stepper"
import { buttonVariants } from "@/components/ui/button"
import { formatDay } from "@/lib/dates"
import type { WeekMealView } from "@/lib/db/queries/week"
import { COOK_TIME_LABELS, MEAL_LABELS } from "@/lib/labels"
import { cn } from "@/lib/utils"

const MEAL_TITLES = { lunch: "Almuerzo", dinner: "Cena" } as const

export function PendingTag() {
  return (
    <span className="inline-flex w-fit items-center gap-1 rounded-sm bg-pendiente-soft px-2 py-0.5 text-sm text-pendiente-foreground">
      <CalendarClock className="size-4 stroke-[1.75]" aria-hidden />
      Pendiente
    </span>
  )
}

export function SameDishTag() {
  return (
    <span className="inline-flex w-fit items-center gap-1 rounded-sm border border-input px-2 py-0.5 text-sm text-muted-foreground">
      <Repeat className="size-4 stroke-[1.75]" aria-hidden />
      Mismo plato
    </span>
  )
}

/** Who eats, cook time and minutes: "Cami, Seba · normal · 45 min". */
export function mealDetails(meal: WeekMealView): string {
  const eaters = meal.attendees.filter((a) => !a.ateOut).map((a) => a.alias)
  const parts = [eaters.join(", ") || null, COOK_TIME_LABELS[meal.cookTime], meal.dish ? `${meal.dish.minutes} min` : null]
  return parts.filter(Boolean).join(" · ")
}

/** DESIGN.md §6.2 as a row of "Lo que queda de la semana". */
export function WeekMealRow({ meal, repeated, today }: { meal: WeekMealView; repeated: boolean; today: boolean }) {
  const label = `${formatDay(meal.date)}, ${MEAL_LABELS[meal.meal]}`
  const pending = meal.state === "pending"
  const outside = meal.attendees.filter((a) => a.ateOut).map((a) => a.alias)
  const eaters = meal.attendees.length - outside.length
  const nobody = eaters === 0 && meal.guests === 0

  return (
    <li
      className={cn(
        "grid gap-3 border-b border-border py-4 last:border-b-0 sm:grid-cols-[7rem_minmax(0,1fr)]",
        pending && "border-l-4 border-l-pendiente pl-3",
      )}
    >
      <p className="flex gap-2 sm:flex-col sm:gap-0">
        <span className="font-bold">
          {today && "Hoy · "}
          {formatDay(meal.date)}
        </span>
        <span className="text-muted-foreground">{MEAL_TITLES[meal.meal]}</span>
      </p>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {meal.dish ? (
            <h3 className="text-dish break-words text-pretty">{meal.dish.name}</h3>
          ) : (
            <p className="text-base text-muted-foreground">{nobody ? "Nadie come en casa" : "Sin plato todavía."}</p>
          )}
          {pending && <PendingTag />}
          {repeated && !pending && <SameDishTag />}
        </div>

        {meal.dish && (
          <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            <User className="size-4 stroke-[1.75]" aria-hidden />
            {mealDetails(meal)}
          </p>
        )}
        {outside.length > 0 && !pending && (
          <p className="text-sm text-muted-foreground">Comió afuera: {outside.join(", ")}</p>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {pending ? (
            <Link href={`/week/meals/${meal.id}/move`} className={buttonVariants({ variant: "link", className: "px-0" })}>
              Correr plato
            </Link>
          ) : (
            <>
              {eaters > 0 && (
                <Link
                  href={`/week/meals/${meal.id}/ate-out`}
                  className={buttonVariants({ variant: "link", className: "px-0" })}
                >
                  Comí afuera
                </Link>
              )}
              {!nobody && (
                <Link
                  href={`/week/meals/${meal.id}/change`}
                  className={buttonVariants({ variant: "link", className: "px-0" })}
                >
                  Cambiar plato
                </Link>
              )}
            </>
          )}
          {!pending && <GuestsStepper mealId={meal.id} guests={meal.guests} label={label} />}
        </div>
      </div>
    </li>
  )
}
