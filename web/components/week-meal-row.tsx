import { CalendarClock, Repeat, User } from "lucide-react"
import Link from "next/link"

import { GuestsStepper } from "@/components/guests-stepper"
import { buttonVariants } from "@/components/ui/button"
import { formatDay } from "@/lib/dates"
import type { WeekMealView } from "@/lib/db/queries/week"
import { COOK_TIME_LABELS, MEAL_LABELS } from "@/lib/labels"
import type { SharedMeal } from "@/lib/shared-view"
import { cn } from "@/lib/utils"

const MEAL_TITLES = { lunch: "Almuerzo", dinner: "Cena" } as const

/** A meal as the week screens show it: who eats carries only alias, id and the mark. */
export type MealView = SharedMeal<WeekMealView>

/** Where the meal's links go and which of its actions the viewer has. */
export type MealAccess = {
  base: string
  canMarkAteOut: boolean
  canChangeDish: boolean
  canEditGuests: boolean
}

export const OWNER_ACCESS: MealAccess = {
  base: "/week",
  canMarkAteOut: true,
  canChangeDish: true,
  canEditGuests: true,
}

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
export function mealDetails(meal: MealView): string {
  const eaters = meal.attendees.filter((a) => !a.ateOut).map((a) => a.alias)
  const parts = [
    eaters.join(", ") || null,
    COOK_TIME_LABELS[meal.cookTime],
    meal.dish ? `${meal.dish.minutes} min` : null,
  ]
  return parts.filter(Boolean).join(" · ")
}

/**
 * DESIGN.md §6.2, "Lo que queda de la semana": one group per day, with the day once
 * on the left and its meals (lunch, then dinner) together on the right.
 */
export function WeekDayGroup({
  date,
  today,
  children,
}: {
  date: string
  today: boolean
  children: React.ReactNode
}) {
  return (
    <li className="grid gap-3 border-b border-border py-5 first:pt-2 last:border-b-0 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <h3 className="font-bold">
        {today && "Hoy · "}
        {formatDay(date)}
      </h3>
      <ul className="flex flex-col gap-5">{children}</ul>
    </li>
  )
}

/** One meal inside its day: the meal name first, then the dish, who eats and its actions. */
export function WeekMealRow({
  meal,
  repeated,
  access = OWNER_ACCESS,
}: {
  meal: MealView
  repeated: boolean
  access?: MealAccess
}) {
  const label = `${formatDay(meal.date)}, ${MEAL_LABELS[meal.meal]}`
  const pending = meal.state === "pending"
  const outside = meal.attendees.filter((a) => a.ateOut).map((a) => a.alias)
  const eaters = meal.attendees.length - outside.length
  const nobody = eaters === 0 && meal.guests === 0

  return (
    <li
      className={cn(
        "flex flex-col gap-2",
        pending && "border-l-4 border-l-pendiente pl-3"
      )}
    >
      <p className="text-sm font-bold text-muted-foreground">
        {MEAL_TITLES[meal.meal]}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {meal.dish ? (
          <h4 className="text-dish text-pretty break-words">
            {meal.dish.name}
          </h4>
        ) : (
          <p className="text-base text-muted-foreground">
            {nobody ? "Nadie come en casa" : "Sin plato todavía."}
          </p>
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
        <p className="text-sm text-muted-foreground">
          Comió afuera: {outside.join(", ")}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {pending ? (
          access.canMarkAteOut && (
            <Link
              href={`${access.base}/meals/${meal.id}/move`}
              className={buttonVariants({ variant: "link", className: "px-0" })}
            >
              Correr plato
            </Link>
          )
        ) : (
          <>
            {eaters > 0 && access.canMarkAteOut && (
              <Link
                href={`${access.base}/meals/${meal.id}/ate-out`}
                className={buttonVariants({
                  variant: "link",
                  className: "px-0",
                })}
              >
                Comí afuera
              </Link>
            )}
            {!nobody && access.canChangeDish && (
              <Link
                href={`${access.base}/meals/${meal.id}/change`}
                className={buttonVariants({
                  variant: "link",
                  className: "px-0",
                })}
              >
                Cambiar plato
              </Link>
            )}
          </>
        )}
        {!pending && access.canEditGuests && (
          <GuestsStepper mealId={meal.id} guests={meal.guests} label={label} />
        )}
      </div>
    </li>
  )
}
