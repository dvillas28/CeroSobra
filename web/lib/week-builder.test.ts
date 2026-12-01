import { describe, expect, it } from "vitest"

import {
  type PersonSnapshot,
  type RoutineSlot,
  WEEK_START_MESSAGES,
  buildWeekMeals,
  fullRoutine,
  nextWeekStartMessage,
  staplesToMark,
  validateWeekStart,
  weekSummaryParts,
} from "@/lib/week-builder"

const cami: PersonSnapshot = { personId: "p1", alias: "Cami", factor: 1, restrictions: ["vegetarian"], excludedCodes: [] }
const seba: PersonSnapshot = { personId: "p2", alias: "Seba", factor: 1.25, restrictions: [], excludedCodes: [] }
const people = [cami, seba]

const everyone: RoutineSlot[] = fullRoutine(["p1", "p2"])

const without = (routine: RoutineSlot[], weekday: number, meal: "lunch" | "dinner") =>
  routine.map((s) => (s.weekday === weekday && s.meal === meal ? { ...s, personIds: [] } : s))

const MONDAY_MORNING = new Date("2026-11-30T12:00:00Z") // 09:00 in Chile
const MONDAY_AFTERNOON = new Date("2026-11-30T20:00:00Z") // 17:00 in Chile

describe("buildWeekMeals", () => {
  it("plans 14 meals when everyone eats at home", () => {
    const { meals, summary } = buildWeekMeals({
      start: "2026-11-30",
      now: MONDAY_MORNING,
      routine: everyone,
      people,
      guests: {},
    })
    expect(meals).toHaveLength(14)
    expect(summary.inHome).toBe(14)
    expect(meals.every((m) => m.state === "planned" && m.dish === null && m.recipeId === null)).toBe(true)
    expect(meals[0]).toMatchObject({ date: "2026-11-30", meal: "lunch", guests: 0 })
    expect(meals[0].attendees.map((a) => a.alias)).toEqual(["Cami", "Seba"])
    expect(meals[0].attendees.every((a) => a.ateOut === false)).toBe(true)
  })

  it("leaves out meals that already passed in Chile", () => {
    const { meals } = buildWeekMeals({
      start: "2026-11-30",
      now: MONDAY_AFTERNOON,
      routine: everyone,
      people,
      guests: {},
    })
    expect(meals).toHaveLength(13)
    expect(meals[0]).toMatchObject({ date: "2026-11-30", meal: "dinner" })
  })

  it("plans a meal with only guests", () => {
    const { meals } = buildWeekMeals({
      start: "2026-11-30",
      now: MONDAY_MORNING,
      routine: without(everyone, 0, "lunch"),
      people,
      guests: { "2026-11-30:lunch": 2 },
    })
    expect(meals[0]).toMatchObject({ date: "2026-11-30", meal: "lunch", guests: 2, attendees: [] })
  })

  it("marks a meal with nobody as empty", () => {
    const { meals, summary } = buildWeekMeals({
      start: "2026-11-30",
      now: MONDAY_MORNING,
      routine: without(everyone, 1, "lunch"),
      people,
      guests: {},
    })
    expect(meals.find((m) => m.date === "2026-12-01" && m.meal === "lunch")).toBeUndefined()
    expect(summary.empty).toEqual([{ date: "2026-12-01", meal: "lunch" }])
    expect(summary.inHome).toBe(13)
  })

  it("plans nothing when nobody eats at home", () => {
    const { meals, summary } = buildWeekMeals({
      start: "2026-11-30",
      now: MONDAY_MORNING,
      routine: fullRoutine([]),
      people,
      guests: {},
    })
    expect(meals).toHaveLength(0)
    expect(summary.empty).toHaveLength(14)
  })

  it("keeps each slot's cook time and ignores people who are gone", () => {
    const routine = everyone.map((s) =>
      s.weekday === 0 && s.meal === "lunch" ? { ...s, cookTime: "quick" as const, personIds: ["p1", "gone"] } : s,
    )
    const { meals } = buildWeekMeals({ start: "2026-11-30", now: MONDAY_MORNING, routine, people, guests: {} })
    expect(meals[0].cookTime).toBe("quick")
    expect(meals[0].attendees.map((a) => a.personId)).toEqual(["p1"])
  })
})

describe("staplesToMark", () => {
  it("lists staple codes only", () => {
    const codes = staplesToMark()
    expect(codes).toContain("sal")
    expect(codes).toContain("aceite-vegetal")
    expect(codes).not.toContain("arroz")
  })
})

describe("validateWeekStart", () => {
  const ok = { start: "2026-11-30", today: "2026-11-29", maxRepeats: 2, guests: { "2026-11-30:lunch": 2 } }

  it("accepts a valid start", () => {
    expect(validateWeekStart(ok)).toBeNull()
    expect(validateWeekStart({ ...ok, start: "2026-11-29" })).toBeNull()
  })

  it("rejects past or malformed days", () => {
    expect(validateWeekStart({ ...ok, start: "2026-11-28" })).toBe(WEEK_START_MESSAGES.start)
    expect(validateWeekStart({ ...ok, start: "" })).toBe(WEEK_START_MESSAGES.start)
  })

  it("checks the repeat limit", () => {
    expect(validateWeekStart({ ...ok, maxRepeats: 0 })).toBe(WEEK_START_MESSAGES.maxRepeats)
    expect(validateWeekStart({ ...ok, maxRepeats: 1.5 })).toBe(WEEK_START_MESSAGES.maxRepeats)
  })

  it("checks guests", () => {
    expect(validateWeekStart({ ...ok, guests: { x: -1 } })).toBe(WEEK_START_MESSAGES.guests)
    expect(validateWeekStart({ ...ok, guests: { x: 21 } })).toBe(WEEK_START_MESSAGES.guests)
  })
})

describe("weekSummaryParts", () => {
  it("counts meals at home and empty ones in words", () => {
    expect(
      weekSummaryParts("2026-11-30", {
        inHome: 11,
        empty: [
          { date: "2026-12-01", meal: "lunch" },
          { date: "2026-12-02", meal: "lunch" },
          { date: "2026-12-03", meal: "dinner" },
        ],
      }),
    ).toEqual(["lun 30 nov – dom 6 dic", "11 comidas en casa", "2 almuerzos sin nadie en casa", "1 cena sin nadie en casa"])
    expect(weekSummaryParts("2026-11-30", { inHome: 1, empty: [] })).toEqual([
      "lun 30 nov – dom 6 dic",
      "1 comida en casa",
    ])
  })
})

describe("validateWeekStart with the current week", () => {
  const base = { today: "2026-12-02", maxRepeats: 2, guests: {} }

  it("does not let the next week start before the current one ends", () => {
    expect(validateWeekStart({ ...base, start: "2026-12-03", earliest: "2026-12-07" })).toBe(
      nextWeekStartMessage("2026-12-07"),
    )
    expect(nextWeekStartMessage("2026-12-07")).toContain("lun 7 dic")
  })

  it("accepts the day after the current week ends", () => {
    expect(validateWeekStart({ ...base, start: "2026-12-07", earliest: "2026-12-07" })).toBeNull()
  })
})
