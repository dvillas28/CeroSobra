/**
 * WCAG 2.1 contrast helpers, used to check the theme tokens of
 * `app/globals.css` against DESIGN.md §2.3 and §2.5.
 */

function channel(value: number): number {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

function luminance(hex: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Expected a #RRGGBB color, got "${hex}"`)
  const h = hex.slice(1)
  const [r, g, b] = [0, 2, 4].map((i) => channel(parseInt(h.slice(i, i + 2), 16)))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Contrast ratio between two `#RRGGBB` colors, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function blockBody(css: string, selector: RegExp): string {
  const match = selector.exec(css)
  if (!match) return ""
  const start = match.index + match[0].length
  return css.slice(start, css.indexOf("}", start))
}

function readVariables(body: string): Record<string, string> {
  const variables: Record<string, string> = {}
  const clean = body.replace(/\/\*[\s\S]*?\*\//g, "")
  for (const [, name, value] of clean.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    variables[name] = value.trim().toLowerCase()
  }
  return variables
}

/** Variables of the first `:root` block (light) and the first `.dark` block (dark), without "--". */
export function readThemeTokens(css: string): { light: Record<string, string>; dark: Record<string, string> } {
  return {
    light: readVariables(blockBody(css, /:root\s*\{/)),
    dark: readVariables(blockBody(css, /@media screen\s*\{\s*\.dark\s*\{/)),
  }
}
