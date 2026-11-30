import { catalog } from "@/lib/catalog"
import { formatDay, isMealPast, weekDates, weekdayOf } from "@/lib/dates"
import { mealKey } from "@/lib/menu-validate"
import type { Attendee, CookTime, Meal, PlannedMeal, Slot } from "@/lib/types"

/** One routine cell: who eats at home and how much time there is to cook. weekday 0 = Monday. */
export type RoutineSlot = { weekday: number; meal: Meal; cookTime: CookTime; personIds: string[] }

export type PersonSnapshot = Omit<Attendee, "ateOut">

export const MEALS: Meal[] = ["lunch", "dinner"]

/** 14 slots with everyone at home and normal cook time: the default routine. */
export function fullRoutine(personIds: string[], cookTime: CookTime = "normal"): RoutineSlot[] {
  return Array.from({ length: 7 }, (_, weekday) =>
    MEALS.map((meal) => ({ weekday, meal, cookTime, personIds: [...personIds] })),
  ).flat()
}

/**
 * Turns the routine into the week's meals from `start`. Meals that already
 * passed (Chile time) are left out. A meal with nobody from the house but
 * with guests is still planned; with nobody at all it is "empty".
 */
export function buildWeekMeals(input: {
  start: string
  now: Date
  routine: RoutineSlot[]
  people: PersonSnapshot[]
  /** Keyed by `${date}:${meal}`. */
  guests: Record<string, number>
}): { meals: Omit<PlannedMeal, "id">[]; summary: { inHome: number; empty: Slot[] } } {
  const byId = new Map(input.people.map((p) => [p.personId, p]))
  const meals: Omit<PlannedMeal, "id">[] = []
  const empty: Slot[] = []

  for (const date of weekDates(input.start)) {
    for (const meal of MEALS) {
      const slot: Slot = { date, meal }
      if (isMealPast(slot, input.now)) continue

      const routine = input.routine.find((r) => r.weekday === weekdayOf(date) && r.meal === meal)
      const attendees: Attendee[] = (routine?.personIds ?? [])
        .map((id) => byId.get(id))
        .filter((p): p is PersonSnapshot => p !== undefined)
        .map((p) => ({ ...p, ateOut: false }))
      const guests = Math.max(0, Math.trunc(input.guests[mealKey(slot)] ?? 0))

      if (attendees.length === 0 && guests === 0) {
        empty.push(slot)
        continue
      }
      meals.push({
        ...slot,
        cookTime: routine?.cookTime ?? "normal",
        guests,
        attendees,
        dish: null,
        recipeId: null,
        state: "planned",
        carriedFromMealId: null,
      })
    }
  }

  return { meals, summary: { inHome: meals.length, empty } }
}

/** Somebody eats the meal at home: a person who did not eat out, or a guest. */
export function eatsSomeone(meal: Pick<PlannedMeal, "attendees" | "guests">): boolean {
  return meal.guests > 0 || meal.attendees.some((a) => !a.ateOut)
}

/** Staples (salt, oil, spices) start the week marked "ya lo tengo". */
export function staplesToMark(): string[] {
  return catalog.filter((e) => e.staple).map((e) => e.code)
}

export const WEEK_START_MESSAGES = {
  start: "Elige un día desde hoy en adelante para continuar.",
  maxRepeats: "Elige cuántas veces se puede repetir un plato, entre 1 y 7.",
  guests: "Indica entre 0 y 20 invitados por comida.",
  nobody:
    "Nadie come en casa esta semana, así que no hay menú que armar. Marca al menos una comida en la rutina para continuar.",
} as const

export const MAX_GUESTS = 20

/** "Armar semana siguiente": the new week cannot start before the current one ends. */
export function nextWeekStartMessage(earliest: string): string {
  return `La semana siguiente empieza cuando termina la actual. Elige el ${formatDay(earliest)} o un día posterior para continuar.`
}

/**
 * Checks step 3 (first day, repeat limit, guests). Returns interface copy or null.
 * `earliest` is the day after the current week ends, when building the next one.
 */
export function validateWeekStart(input: {
  start: string
  today: string
  maxRepeats: number
  guests: Record<string, number>
  earliest?: string
}): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.start) || Number.isNaN(Date.parse(input.start)) || input.start < input.today) {
    return WEEK_START_MESSAGES.start
  }
  if (input.earliest && input.start < input.earliest) return nextWeekStartMessage(input.earliest)
  if (!Number.isInteger(input.maxRepeats) || input.maxRepeats < 1 || input.maxRepeats > 7) {
    return WEEK_START_MESSAGES.maxRepeats
  }
  for (const n of Object.values(input.guests)) {
    if (!Number.isInteger(n) || n < 0 || n > MAX_GUESTS) return WEEK_START_MESSAGES.guests
  }
  return null
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`
}

/** "Tu semana" summary parts: ["lun 30 nov – dom 6 dic", "13 comidas en casa", "1 almuerzo sin nadie en casa"]. */
export function weekSummaryParts(start: string, summary: { inHome: number; empty: Slot[] }): string[] {
  const days = weekDates(start)
  const parts = [
    `${formatDay(days[0])} – ${formatDay(days[6])}`,
    plural(summary.inHome, "comida en casa", "comidas en casa"),
  ]
  const lunches = summary.empty.filter((s) => s.meal === "lunch").length
  const dinners = summary.empty.filter((s) => s.meal === "dinner").length
  if (lunches > 0) parts.push(plural(lunches, "almuerzo sin nadie en casa", "almuerzos sin nadie en casa"))
  if (dinners > 0) parts.push(plural(dinners, "cena sin nadie en casa", "cenas sin nadie en casa"))
  return parts
}
