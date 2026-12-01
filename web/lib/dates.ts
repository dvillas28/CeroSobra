import type { Meal, Slot } from "@/lib/types"

/**
 * Dates as YYYY-MM-DD are calendar days with no time. Instants (Date) are
 * read in America/Santiago, because the server runs in UTC.
 */

const TIME_ZONE = "America/Santiago"
const MEAL_ENDS_AT_HOUR: Record<Meal, number> = { lunch: 16, dinner: 23 }

const WEEKDAYS = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"]
const LONG_WEEKDAYS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]

function toUtc(date: string): Date {
  return new Date(`${date}T00:00:00Z`)
}

function fromUtc(d: Date): string {
  return d.toISOString().slice(0, 10)
}

/** 0 = Monday … 6 = Sunday. */
export function weekdayOf(date: string): number {
  return (toUtc(date).getUTCDay() + 6) % 7
}

export function addDays(date: string, n: number): string {
  const d = toUtc(date)
  d.setUTCDate(d.getUTCDate() + n)
  return fromUtc(d)
}

export function weekDates(start: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(start, i))
}

/** "lun 30 nov". */
export function formatDay(date: string): string {
  const d = toUtc(date)
  return `${WEEKDAYS[weekdayOf(date)]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`
}

/** "miércoles 2". */
export function formatDayLong(date: string): string {
  return `${LONG_WEEKDAYS[weekdayOf(date)]} ${toUtc(date).getUTCDate()}`
}

const chileParts = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
})

function chileNow(now: Date): { date: string; hour: number } {
  const parts = Object.fromEntries(chileParts.formatToParts(now).map((p) => [p.type, p.value]))
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) }
}

export function todayInChile(now: Date): string {
  return chileNow(now).date
}

/** Lunch ends at 16:00 and dinner at 23:00, Chile time. */
export function isMealPast(slot: Slot, now: Date): boolean {
  const { date, hour } = chileNow(now)
  if (date !== slot.date) return date > slot.date
  return hour >= MEAL_ENDS_AT_HOUR[slot.meal]
}
