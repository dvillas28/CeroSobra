import { MealCard, type SlotView } from "@/components/meal-card"
import type { MealView } from "@/components/week-meal-row"
import { formatDay, isMealPast, todayInChile, weekDates } from "@/lib/dates"
import { mealKey, normalizeDishName } from "@/lib/menu-validate"
import { MEALS } from "@/lib/week-builder"

const MEAL_TITLES = { lunch: "Almuerzo", dinner: "Cena" } as const

/** Every slot of the week: a meal, nobody at home, or already past when the week was built. */
export function weekSlots(start: string, meals: MealView[], createdAt: Date, now: Date) {
  const byKey = new Map(meals.map((m) => [mealKey(m), m]))
  const counts = new Map<string, number>()
  for (const m of meals) {
    if (m.dish) {
      const name = normalizeDishName(m.dish.name)
      counts.set(name, (counts.get(name) ?? 0) + 1)
    }
  }
  return weekDates(start).map((date) => ({
    date,
    slots: MEALS.map((meal): SlotView => {
      const m = byKey.get(mealKey({ date, meal }))
      if (m) {
        const repeated = m.dish ? (counts.get(normalizeDishName(m.dish.name)) ?? 0) > 1 : false
        return { kind: "meal", meal: m, repeated, past: isMealPast(m, now) }
      }
      return { kind: isMealPast({ date, meal }, createdAt) ? "past" : "empty", meal }
    }),
  }))
}

/**
 * DESIGN.md §6.2: from 1536 px a 7 × 2 grid (days × lunch and dinner); below,
 * one card per day with both meals.
 */
export function WeekGrid({
  start,
  meals,
  createdAt,
  canChangeDish,
  base = "/week",
}: {
  start: string
  meals: MealView[]
  createdAt: Date
  canChangeDish: boolean
  base?: string
}) {
  const now = new Date()
  const today = todayInChile(now)
  const days = weekSlots(start, meals, createdAt, now)

  return (
    <>
      <div className="hidden grid-cols-[auto_repeat(7,minmax(0,1fr))] gap-2 2xl:grid">
        <span />
        {days.map((d) => (
          <p key={d.date} className="px-1 text-sm font-bold">
            {d.date === today ? "Hoy · " : ""}
            {formatDay(d.date)}
          </p>
        ))}
        {MEALS.map((meal, i) => (
          <div key={meal} className="contents">
            <p className="self-center pr-2 font-display text-dish">{MEAL_TITLES[meal]}</p>
            {days.map((d) => (
              <MealCard
                key={d.date}
                slot={d.slots[i]}
                today={d.date === today}
                canChangeDish={canChangeDish}
                base={base}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:hidden">
        {days.map((d) => (
          <section key={d.date} aria-label={formatDay(d.date)} className="flex flex-col gap-2">
            <h2 className="text-title">{formatDay(d.date)}</h2>
            {d.slots.map((slot, i) => (
              <MealCard
                key={MEALS[i]}
                slot={slot}
                today={d.date === today}
                heading={MEAL_TITLES[MEALS[i]]}
                canChangeDish={canChangeDish}
                base={base}
              />
            ))}
          </section>
        ))}
      </div>
    </>
  )
}
