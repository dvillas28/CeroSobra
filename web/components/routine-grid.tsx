"use client"

import { CircleAlert, Clock, User } from "lucide-react"
import Link from "next/link"
import { useState, useTransition } from "react"

import { saveRoutineAction } from "@/app/onboarding/routine/actions"
import { UnsavedNotice } from "@/components/unsaved-notice"
import { useUnsavedChanges } from "@/hooks/use-unsaved-changes"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { COOK_TIME_LABELS, MEAL_LABELS } from "@/lib/labels"
import { PEOPLE_MESSAGES } from "@/lib/people"
import type { CookTime, Meal } from "@/lib/types"
import { cn } from "@/lib/utils"
import { MEALS, type RoutineSlot } from "@/lib/week-builder"

type Person = { id: string; alias: string }

const NEXT_COOK_TIME: Record<CookTime, CookTime> = { quick: "normal", normal: "relaxed", relaxed: "quick" }
const MEAL_TITLES: Record<Meal, string> = { lunch: "Almuerzo", dinner: "Cena" }

export function RoutineGrid({
  people,
  initial,
  dayLabels,
  place = "onboarding",
}: {
  people: Person[]
  initial: RoutineSlot[]
  /** "settings" is Ajustes del hogar: it saves and goes back there. */
  place?: "onboarding" | "settings"
  /** 7 labels, Monday first: "lun 30 nov". */
  dayLabels: string[]
}) {
  const [routine, setRoutine] = useState(initial)
  const [day, setDay] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const dirty = place === "settings" && JSON.stringify(routine) !== JSON.stringify(initial)
  useUnsavedChanges(dirty && !pending)

  const slot = (weekday: number, meal: Meal) =>
    routine.find((s) => s.weekday === weekday && s.meal === meal) as RoutineSlot

  function update(weekday: number, meal: Meal, patch: (s: RoutineSlot) => RoutineSlot) {
    setRoutine(routine.map((s) => (s.weekday === weekday && s.meal === meal ? patch(s) : s)))
  }
  const toggle = (weekday: number, meal: Meal, personId: string, on: boolean) =>
    update(weekday, meal, (s) => ({
      ...s,
      personIds: on ? [...s.personIds, personId] : s.personIds.filter((id) => id !== personId),
    }))
  const cycle = (weekday: number, meal: Meal) =>
    update(weekday, meal, (s) => ({ ...s, cookTime: NEXT_COOK_TIME[s.cookTime] }))

  function save() {
    startTransition(async () => {
      try {
        const result = await saveRoutineAction(routine, place)
        if (result?.error) setError(result.error)
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
    })
  }

  /** In the computer table the row header already shows the clock, so the button goes without it. */
  const timeButton = (weekday: number, meal: Meal, withIcon = true) => {
    const s = slot(weekday, meal)
    return (
      <Button
        variant="outline"
        size="sm"
        className="h-auto min-h-9 w-full gap-1 px-1 py-1.5 leading-tight whitespace-normal"
        aria-label={`Tiempo para cocinar del ${dayLabels[weekday]}, ${MEAL_LABELS[meal]}: ${COOK_TIME_LABELS[s.cookTime]}. Toca para cambiarlo.`}
        onClick={() => cycle(weekday, meal)}
      >
        {withIcon && <Clock aria-hidden />}
        {COOK_TIME_LABELS[s.cookTime]}
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Computer: DESIGN.md §6.7 bis */}
      <div className="hidden overflow-x-auto rounded-lg border border-border bg-card p-4 md:block">
        {/* Fixed layout: equal day columns, so a longer cook time never widens its column. */}
        <table className="w-full table-fixed border-collapse text-base">
          <thead>
            <tr>
              <th scope="col" className="w-44 text-left">
                <span className="sr-only">Persona</span>
              </th>
              {dayLabels.map((label) => (
                <th key={label} scope="col" className="px-1 pb-3 text-center text-sm font-bold whitespace-nowrap">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          {MEALS.map((meal) => (
            <tbody key={meal}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={8}
                  className="border-b-2 border-foreground pt-4 pb-2 text-left font-display text-dish font-medium"
                >
                  {MEAL_TITLES[meal]}
                </th>
              </tr>
              {people.map((p) => (
                <tr key={p.id} className="border-b border-border">
                  <th scope="row" className="py-2 pr-2 text-left font-normal">
                    <span className="flex items-center gap-2">
                      <User className="size-5 shrink-0 stroke-[1.75]" aria-hidden />
                      {p.alias} come en casa
                    </span>
                  </th>
                  {dayLabels.map((label, weekday) => (
                    <td key={label} className="text-center">
                      <span className="inline-flex size-11 items-center justify-center">
                        <Checkbox
                          aria-label={`${p.alias} come en casa el ${label}, ${MEAL_LABELS[meal]}`}
                          checked={slot(weekday, meal).personIds.includes(p.id)}
                          onCheckedChange={(on) => toggle(weekday, meal, p.id, on)}
                        />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-b border-border">
                <th scope="row" className="py-2 pr-2 text-left font-normal text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Clock className="size-5 shrink-0 stroke-[1.75]" aria-hidden />
                    Tiempo para cocinar
                  </span>
                </th>
                {dayLabels.map((label, weekday) => (
                  <td key={label} className="px-1 py-2 text-center">
                    {timeButton(weekday, meal, false)}
                  </td>
                ))}
              </tr>
            </tbody>
          ))}
        </table>
      </div>

      {/* Phone: one day at a time */}
      <div className="flex flex-col gap-4 md:hidden">
        <div className="grid grid-cols-7 gap-1" role="group" aria-label="Día">
          {dayLabels.map((label, weekday) => (
            <button
              key={label}
              type="button"
              aria-pressed={day === weekday}
              aria-label={label}
              onClick={() => setDay(weekday)}
              className={cn(
                "flex h-11 items-center justify-center rounded-md border text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                day === weekday
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground",
              )}
            >
              {label.split(" ")[0]}
            </button>
          ))}
        </div>
        <section className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4" aria-live="polite">
          <h2 className="text-title">{dayLabels[day]}</h2>
          {MEALS.map((meal) => (
            <div key={meal} className="flex flex-col gap-2 border-t border-border pt-4 first-of-type:border-t-0 first-of-type:pt-0">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-dish">{MEAL_TITLES[meal]}</h3>
                <div className="w-32">{timeButton(day, meal)}</div>
              </div>
              <div className="flex flex-wrap gap-x-6">
                {people.map((p) => (
                  <label key={p.id} className="flex min-h-11 items-center gap-3 text-base">
                    <Checkbox
                      checked={slot(day, meal).personIds.includes(p.id)}
                      onCheckedChange={(on) => toggle(day, meal, p.id, on)}
                    />
                    {p.alias}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <Clock className="mt-0.5 size-4 shrink-0 stroke-[1.75]" aria-hidden />
        Toca el tiempo para cambiarlo: rápido (hasta 20 min), normal (hasta 45 min) o sin apuro.
      </p>

      {error && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {dirty && <UnsavedNotice saveLabel="Guardar rutina" />}

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
        <Link
          href={place === "settings" ? "/settings" : "/onboarding/people"}
          className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-fit")}
        >
          {place === "settings" ? "Volver a Ajustes del hogar" : "Volver a personas"}
        </Link>
        <Button onClick={save} disabled={pending} className="w-full sm:w-fit">
          {place === "settings" ? "Guardar rutina" : "Continuar al inicio de la semana"}
        </Button>
      </div>
    </div>
  )
}
