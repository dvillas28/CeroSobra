import { and, asc, eq, inArray } from "drizzle-orm"

import { db } from "@/lib/db"
import { loadPeople, loadRoutine } from "@/lib/db/queries/household"
import { alreadyHave, household, person, recipe, week, weekMeal, weekMealAttendee } from "@/lib/db/schema"
import { carryPending, repeatLastWeek } from "@/lib/next-week"
import type { Dish, PlannedMeal, Restriction } from "@/lib/types"
import { MEALS, buildWeekMeals, staplesToMark } from "@/lib/week-builder"

export type CreateWeekResult = { weekId: string } | { error: "nobody" | "active-week" }

/**
 * Creates the active week from the current routine: copies who eats each meal,
 * stores guests and marks staples as "ya lo tengo". Everything goes in one batch.
 * With `previous` (Armar semana siguiente), that week is closed in the same batch,
 * its pending dishes come first and, with `repeat`, its menu is copied.
 */
export async function createWeek(input: {
  householdId: string
  start: string
  maxRepeats: number
  guests: Record<string, number>
  now: Date
  previous?: { weekId: string; repeat: boolean }
}): Promise<CreateWeekResult> {
  const people = await loadPeople(input.householdId)
  const routine = (await loadRoutine(input.householdId, people.map((p) => p.personId))) ?? []
  let { meals } = buildWeekMeals({ start: input.start, now: input.now, routine, people, guests: input.guests })
  if (meals.length === 0) return { error: "nobody" }

  const [active] = await db
    .select({ id: week.id })
    .from(week)
    .where(and(eq(week.householdId, input.householdId), eq(week.status, "active")))
  if (active && active.id !== input.previous?.weekId) return { error: "active-week" }
  if (input.previous && !active) return { error: "active-week" }

  if (input.previous) {
    const { meals: previous } = await loadWeekState(input.previous.weekId)
    meals = carryPending(previous, meals)
    if (input.previous.repeat) meals = repeatLastWeek(previous, meals, input.maxRepeats)
  }

  const weekId = crypto.randomUUID()
  const mealRows = meals.map((m) => ({
    id: crypto.randomUUID(),
    weekId,
    date: m.date,
    meal: m.meal,
    cookTime: m.cookTime,
    guests: m.guests,
    recipeId: m.recipeId,
    carriedFromMealId: m.carriedFromMealId,
  }))
  const attendeeRows = meals.flatMap((m, i) =>
    m.attendees.map((a) => ({ weekMealId: mealRows[i].id, personId: a.personId })),
  )

  await db.batch([
    db.update(household).set({ maxRepeats: input.maxRepeats }).where(eq(household.id, input.householdId)),
    ...(input.previous
      ? [db.update(week).set({ status: "closed" }).where(eq(week.id, input.previous.weekId))]
      : []),
    db.insert(week).values({ id: weekId, householdId: input.householdId, startDate: input.start }),
    db.insert(weekMeal).values(mealRows),
    ...(attendeeRows.length > 0 ? [db.insert(weekMealAttendee).values(attendeeRows)] : []),
    db.insert(alreadyHave).values(staplesToMark().map((productCode) => ({ weekId, productCode }))),
  ])
  return { weekId }
}

export type WeekMealView = PlannedMeal & { buildError: "invalid" | "unavailable" | null }

export type WeekState = {
  week: { id: string; start: string; version: number; createdAt: Date }
  meals: WeekMealView[]
  alreadyHave: Set<string>
}

export async function findActiveWeekId(householdId: string): Promise<string | null> {
  const [row] = await db
    .select({ id: week.id })
    .from(week)
    .where(and(eq(week.householdId, householdId), eq(week.status, "active")))
  return row?.id ?? null
}

/** The week with its meals (dish and who eats) and "ya lo tengo" marks. */
export async function loadWeekState(weekId: string): Promise<WeekState> {
  const [w] = await db.select().from(week).where(eq(week.id, weekId))
  const mealRows = await db
    .select({ meal: weekMeal, recipe })
    .from(weekMeal)
    .leftJoin(recipe, eq(weekMeal.recipeId, recipe.id))
    .where(eq(weekMeal.weekId, weekId))
    .orderBy(asc(weekMeal.date))
  const mealIds = mealRows.map((r) => r.meal.id)

  const [attendees, have] = await Promise.all([
    mealIds.length > 0
      ? db
          .select({ attendee: weekMealAttendee, person })
          .from(weekMealAttendee)
          .innerJoin(person, eq(weekMealAttendee.personId, person.id))
          .where(inArray(weekMealAttendee.weekMealId, mealIds))
          .orderBy(asc(person.position))
      : Promise.resolve([]),
    db.select().from(alreadyHave).where(eq(alreadyHave.weekId, weekId)),
  ])

  const meals: WeekMealView[] = mealRows
    .map(({ meal: m, recipe: r }) => {
      const dish: Dish | null = r ? { name: r.name, minutes: r.minutes, ingredients: r.ingredients } : null
      return {
        id: m.id,
        date: m.date,
        meal: m.meal,
        cookTime: m.cookTime,
        guests: m.guests,
        dish,
        recipeId: m.recipeId,
        state: m.state,
        carriedFromMealId: m.carriedFromMealId,
        buildError: m.buildError,
        attendees: attendees
          .filter((a) => a.attendee.weekMealId === m.id)
          .map((a) => ({
            personId: a.person.id,
            alias: a.person.alias,
            factor: a.person.portionFactor,
            restrictions: a.person.restrictions as Restriction[],
            excludedCodes: a.person.excludedCodes,
            ateOut: a.attendee.ateOut,
          })),
      }
    })
    .sort((a, b) => a.date.localeCompare(b.date) || MEALS.indexOf(a.meal) - MEALS.indexOf(b.meal))

  return {
    week: { id: w.id, start: w.startDate, version: w.version, createdAt: w.createdAt },
    meals,
    alreadyHave: new Set(have.map((h) => h.productCode)),
  }
}

/** A meal of the household's active week, with the whole week, or null if it is not theirs. */
export async function loadOwnedMeal(
  householdId: string,
  mealId: string,
): Promise<{ state: WeekState; meal: WeekMealView } | null> {
  const weekId = await findActiveWeekId(householdId)
  if (!weekId) return null
  const state = await loadWeekState(weekId)
  const meal = state.meals.find((m) => m.id === mealId)
  return meal ? { state, meal } : null
}

/** True if the week is the household's active week. */
export async function isActiveWeekOf(householdId: string, weekId: string): Promise<boolean> {
  const [row] = await db
    .select({ id: week.id })
    .from(week)
    .where(and(eq(week.id, weekId), eq(week.householdId, householdId), eq(week.status, "active")))
  return Boolean(row)
}
