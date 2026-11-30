"use client"

import { CalendarDays, CircleAlert, Users } from "lucide-react"
import Link from "next/link"
import { useMemo, useState, useTransition } from "react"

import { startWeek } from "@/app/onboarding/start/actions"
import { startNextWeek } from "@/app/week/new/actions"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button, buttonVariants } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { formatDay } from "@/lib/dates"
import { MEAL_LABELS } from "@/lib/labels"
import { mealKey } from "@/lib/menu-validate"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { cn } from "@/lib/utils"
import {
  MAX_GUESTS,
  type PersonSnapshot,
  type RoutineSlot,
  WEEK_START_MESSAGES,
  buildWeekMeals,
  nextWeekStartMessage,
  validateWeekStart,
  weekSummaryParts,
} from "@/lib/week-builder"

type Props = {
  people: PersonSnapshot[]
  routine: RoutineSlot[]
  today: string
  initialMaxRepeats: number
  /** "next" is Armar semana siguiente: it closes the current week and can repeat its menu. */
  mode?: "first" | "next"
  initialStart?: string
  /** "next" only: the day after the current week ends; the new week cannot start before. */
  earliest?: string
  /** Pending dishes of the current week, which go first in the next one. */
  pendingCount?: number
}

export function StartWeekForm({
  people,
  routine,
  today,
  initialMaxRepeats,
  mode = "first",
  initialStart,
  earliest,
  pendingCount = 0,
}: Props) {
  const [start, setStart] = useState(initialStart ?? today)
  const [repeating, setRepeating] = useState(false)
  const [maxRepeatsText, setMaxRepeatsText] = useState(String(initialMaxRepeats))
  const [guestsText, setGuestsText] = useState<Record<string, string>>({})
  const [error, setError] = useState<{ message: string; nobody?: boolean } | null>(null)
  const [pending, startTransition] = useTransition()

  const guests = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(guestsText)
          .filter(([, v]) => v.trim() !== "")
          .map(([k, v]) => [k, Number(v)]),
      ),
    [guestsText],
  )

  // Every meal still to come this week, with or without people, for the guest inputs.
  const plan = useMemo(() => {
    const valid = /^\d{4}-\d{2}-\d{2}$/.test(start)
    if (!valid) return null
    const now = new Date()
    const withGuests = buildWeekMeals({ start, now, routine, people, guests })
    const slots = buildWeekMeals({
      start,
      now,
      routine: routine.map((s) => ({ ...s, personIds: [] })),
      people,
      guests: {},
    }).summary.empty
    return { ...withGuests, slots }
  }, [start, routine, people, guests])

  function submit(repeat = false) {
    const maxRepeats = Number(maxRepeatsText)
    const invalid = validateWeekStart({ start, today, maxRepeats, guests, earliest })
    if (invalid) {
      setError({ message: invalid })
      return
    }
    if (plan && plan.meals.length === 0) {
      setError({ message: WEEK_START_MESSAGES.nobody, nobody: true })
      return
    }
    setError(null)
    setRepeating(repeat)
    startTransition(async () => {
      try {
        const result =
          mode === "next"
            ? await startNextWeek({ start, maxRepeats, guests, repeat })
            : await startWeek({ start, maxRepeats, guests })
        if (result?.error) setError({ message: result.error, nobody: result.nobody })
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError({ message: PEOPLE_MESSAGES.unexpected })
      }
    })
  }

  const fieldError = (msg: string) => (error?.message === msg ? <FieldError>{msg}</FieldError> : null)
  const startMessages: string[] = [WEEK_START_MESSAGES.start, ...(earliest ? [nextWeekStartMessage(earliest)] : [])]
  const startError = error && startMessages.includes(error.message) ? error.message : null

  return (
    <div className="flex flex-col gap-8">
      <Field data-invalid={startError ? true : undefined}>
        <FieldLabel htmlFor="start">Primer día</FieldLabel>
        <Input
          id="start"
          type="date"
          min={earliest && earliest > today ? earliest : today}
          value={start}
          className="max-w-56"
          onChange={(e) => setStart(e.target.value)}
        />
        {startError && <FieldError>{startError}</FieldError>}
      </Field>

      <Field data-invalid={error?.message === WEEK_START_MESSAGES.maxRepeats ? true : undefined}>
        <FieldLabel htmlFor="max-repeats">Máximo de veces que se repite un plato en la semana</FieldLabel>
        <Input
          id="max-repeats"
          type="number"
          inputMode="numeric"
          min={1}
          max={7}
          value={maxRepeatsText}
          className="max-w-24"
          onChange={(e) => setMaxRepeatsText(e.target.value)}
        />
        {fieldError(WEEK_START_MESSAGES.maxRepeats)}
      </Field>

      {plan && plan.slots.length > 0 && (
        <details className="group rounded-lg border border-border bg-card">
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-4 py-3 text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Users className="size-5 stroke-[1.75]" aria-hidden />
            Invitados por comida
          </summary>
          <div className="flex flex-col gap-4 border-t border-border px-4 py-4">
            <FieldDescription>
              ¿Vienen invitados? Suma cuántos en cada comida. Cada uno cuenta como una porción normal.
            </FieldDescription>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {plan.slots.map((slot) => {
                const key = mealKey(slot)
                const label = `${formatDay(slot.date)}, ${MEAL_LABELS[slot.meal]}`
                return (
                  <li key={key} className="flex items-center justify-between gap-3">
                    <label htmlFor={`g-${key}`} className="text-base">
                      <span className="sr-only">Invitados del </span>
                      {label}
                    </label>
                    <Input
                      id={`g-${key}`}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={MAX_GUESTS}
                      placeholder="0"
                      value={guestsText[key] ?? ""}
                      className="w-20"
                      onChange={(e) => setGuestsText({ ...guestsText, [key]: e.target.value })}
                    />
                  </li>
                )
              })}
            </ul>
            {fieldError(WEEK_START_MESSAGES.guests)}
          </div>
        </details>
      )}

      {plan && (
        <section aria-labelledby="summary-title" className="flex flex-col gap-2 rounded-lg bg-muted px-4 py-4">
          <h2 id="summary-title" className="flex items-center gap-2 text-title">
            <CalendarDays className="size-5 stroke-[1.75]" aria-hidden />
            Tu semana
          </h2>
          <ul className="flex flex-col gap-1 text-base" aria-live="polite">
            {[
              ...weekSummaryParts(start, plan.summary),
              ...(pendingCount > 0
                ? [`${pendingCount} ${pendingCount === 1 ? "plato pendiente" : "platos pendientes"} de la semana pasada`]
                : []),
            ].map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ul>
        </section>
      )}

      {error && ![...startMessages, WEEK_START_MESSAGES.maxRepeats, WEEK_START_MESSAGES.guests].includes(error.message) && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertDescription className="flex flex-col gap-3">
            <span>{error.message}</span>
            {error.nobody && (
              <Link
                href={mode === "next" ? "/settings/routine" : "/onboarding/routine"}
                className={cn(buttonVariants({ variant: "outline" }), "w-fit")}
              >
                Ir a la rutina
              </Link>
            )}
          </AlertDescription>
        </Alert>
      )}

      {pending && (
        <div role="status" className="flex flex-col gap-2">
          <p className="text-base">
            {repeating ? "Copiando el menú de la semana pasada…" : "Armando tu menú con lo que hay en el catálogo…"}
          </p>
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/3 animate-pulse rounded-full bg-primary" />
          </div>
        </div>
      )}

      {mode === "next" && (
        <section className="flex flex-col items-start gap-3 rounded-lg border border-dashed border-input p-4">
          <p className="text-base">
            Usa el menú de la semana pasada para no armarlo de nuevo. Los platos que no calcen con la rutina de esta
            semana quedan para cambiar.
          </p>
          <Button variant="outline" onClick={() => submit(true)} disabled={pending} className="w-full sm:w-fit">
            Repetir el menú de la semana pasada
          </Button>
        </section>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
        <Link
          href={mode === "next" ? "/week" : "/onboarding/routine"}
          className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-fit")}
        >
          {mode === "next" ? "Volver a Mi semana" : "Volver a la rutina"}
        </Link>
        <Button onClick={() => submit()} disabled={pending} className="w-full sm:w-fit">
          Armar menú de la semana
        </Button>
      </div>
    </div>
  )
}
