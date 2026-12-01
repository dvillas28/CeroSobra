import { describe, expect, it } from "vitest"

import { addDays, formatDay, formatDayLong, isMealPast, todayInChile, weekDates, weekdayOf } from "@/lib/dates"

describe("calendar days", () => {
  it("numbers weekdays from Monday", () => {
    expect(weekdayOf("2026-11-30")).toBe(0)
    expect(weekdayOf("2026-12-06")).toBe(6)
  })

  it("adds days across months and years", () => {
    expect(addDays("2026-11-30", 1)).toBe("2026-12-01")
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01")
    expect(addDays("2026-12-01", -1)).toBe("2026-11-30")
  })

  it("lists the 7 days of a week", () => {
    const days = weekDates("2026-11-30")
    expect(days).toHaveLength(7)
    expect(days[0]).toBe("2026-11-30")
    expect(days.at(-1)).toBe("2026-12-06")
  })

  it("formats days in Spanish", () => {
    expect(formatDay("2026-12-01")).toBe("mar 1 dic")
    expect(formatDay("2026-11-30")).toBe("lun 30 nov")
    expect(formatDay("2026-12-06")).toBe("dom 6 dic")
  })
})

describe("Chile time", () => {
  // Chile in summer is UTC-3: 16:00 local = 19:00Z
  it("ends lunch at 16:00", () => {
    const lunch = { date: "2026-11-30", meal: "lunch" } as const
    expect(isMealPast(lunch, new Date("2026-11-30T18:59:00Z"))).toBe(false)
    expect(isMealPast(lunch, new Date("2026-11-30T19:00:00Z"))).toBe(true)
  })

  it("ends dinner at 23:00, even after midnight UTC", () => {
    const dinner = { date: "2026-11-30", meal: "dinner" } as const
    expect(isMealPast(dinner, new Date("2026-12-01T01:59:00Z"))).toBe(false)
    expect(isMealPast(dinner, new Date("2026-12-01T02:00:00Z"))).toBe(true)
  })

  it("treats earlier and later days correctly", () => {
    const now = new Date("2026-12-01T12:00:00Z")
    expect(isMealPast({ date: "2026-11-30", meal: "dinner" }, now)).toBe(true)
    expect(isMealPast({ date: "2026-12-02", meal: "lunch" }, now)).toBe(false)
  })

  it("knows today in Chile", () => {
    expect(todayInChile(new Date("2026-12-01T02:30:00Z"))).toBe("2026-11-30") // 23:30 in Chile
    expect(todayInChile(new Date("2026-12-01T03:30:00Z"))).toBe("2026-12-01")
  })

  it("follows winter time (UTC-4)", () => {
    const lunch = { date: "2026-06-15", meal: "lunch" } as const
    expect(isMealPast(lunch, new Date("2026-06-15T19:30:00Z"))).toBe(false) // 15:30 local
    expect(isMealPast(lunch, new Date("2026-06-15T20:00:00Z"))).toBe(true)
  })
})

describe("formatDayLong", () => {
  it("writes the weekday in full and the day of the month", () => {
    expect(formatDayLong("2026-12-02")).toBe("miércoles 2")
  })
})
