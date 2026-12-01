import type { Slot } from "@/lib/types"

/**
 * Fixed sample for the landing page cutout (DESIGN.md §6.11): the chicken is
 * bought for Tuesday lunch and Thursday dinner. The dates only set the weekday
 * shown on the tags, so they never depend on today.
 */
export const SAMPLE_CHICKEN_SLOTS: Slot[] = [
  { date: "2026-12-01", meal: "lunch" },
  { date: "2026-12-03", meal: "dinner" },
]
