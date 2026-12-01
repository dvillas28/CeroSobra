import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

import { describe, expect, it } from "vitest"

import { contrastRatio, readThemeTokens } from "@/lib/contrast"

const css = readFileSync(fileURLToPath(new URL("../app/globals.css", import.meta.url)), "utf8")
const themes = readThemeTokens(css)

// DESIGN.md §2.3 and §2.5: text needs 4.5:1, control borders and status marks 3:1.
const TEXT_PAIRS: [string, string][] = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["foreground", "muted"],
  ["primary-foreground", "primary"],
  ["primary-foreground", "primary-hover"],
  ["destino", "destino-soft"],
  ["destino", "background"],
  ["muted-foreground", "background"],
  ["muted-foreground", "muted"],
  ["muted-foreground", "card"],
  ["foreground", "ingrediente-soft"],
  ["pendiente-foreground", "background"],
  ["pendiente-foreground", "pendiente-soft"],
  ["destructive", "card"],
  ["secondary-foreground", "secondary"],
  ["accent-foreground", "accent"],
  ["foreground", "popover"],
  ["sidebar-foreground", "sidebar"],
  ["sidebar-accent-foreground", "sidebar-accent"],
  ["sidebar-primary-foreground", "sidebar-primary"],
]

const BORDER_PAIRS: [string, string][] = [
  ["input", "background"],
  ["ring", "background"],
  ["pendiente", "background"],
  ["input", "card"],
  ["ring", "card"],
  // The chosen theme option is marked with a hierba ring on the sidebar (DESIGN.md §6.9).
  ["primary", "sidebar"],
  ["primary", "sidebar-accent"],
]

describe("contrastRatio", () => {
  it("matches the values measured in DESIGN.md", () => {
    expect(contrastRatio("#1F2A24", "#FAF7F0")).toBeCloseTo(13.87, 1)
    expect(contrastRatio("#FAF7F0", "#3E7C59")).toBeCloseTo(4.64, 1)
  })
})

describe("theme tokens", () => {
  it("every light token has a dark value", () => {
    const missing = Object.keys(themes.light).filter((name) => name !== "radius" && !(name in themes.dark))
    expect(missing).toEqual([])
  })

  for (const theme of ["light", "dark"] as const) {
    it(`text pairs reach AA in the ${theme} theme`, () => {
      for (const [fg, bg] of TEXT_PAIRS) {
        const t = themes[theme]
        expect(contrastRatio(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5)
      }
    })

    it(`control borders reach 3:1 in the ${theme} theme`, () => {
      for (const [fg, bg] of BORDER_PAIRS) {
        const t = themes[theme]
        expect(contrastRatio(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(3)
      }
    })
  }

  it("dark values match the design", () => {
    expect(themes.dark.background).toBe("#141b17")
    expect(themes.dark.primary).toBe("#7cc49a")
    expect(themes.dark["primary-foreground"]).toBe("#10241a")
  })

  it("dark tokens and the dark: variant apply only on screen", () => {
    expect(css).toMatch(/@media screen\s*\{\s*\.dark\s*\{/)
    expect(css).toMatch(/@custom-variant dark\s*\{\s*@media screen\s*\{/)
  })

  it("rejects colors that are not #RRGGBB", () => {
    expect(() => contrastRatio("#abc", "#ffffff")).toThrow()
  })
})
