import { describe, expect, it } from "vitest"

import { slotLabel } from "@/lib/format"
import { SAMPLE_CHICKEN_SLOTS } from "@/lib/landing"

describe("SAMPLE_CHICKEN_SLOTS", () => {
  it("labels the landing example as Tuesday lunch and Thursday dinner", () => {
    expect(SAMPLE_CHICKEN_SLOTS.map(slotLabel)).toEqual(["Mar almuerzo", "Jue cena"])
  })
})
