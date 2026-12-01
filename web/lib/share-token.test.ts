import { describe, expect, it } from "vitest"

import { generateShareToken, LINK_MESSAGES, linkStatus, validateLinkInput } from "@/lib/share-token"

describe("generateShareToken", () => {
  it("makes 22 url-safe characters", () => {
    expect(generateShareToken()).toMatch(/^[A-Za-z0-9_-]{22}$/)
  })

  it("does not repeat in 1000 tokens", () => {
    const tokens = new Set(Array.from({ length: 1000 }, generateShareToken))
    expect(tokens.size).toBe(1000)
  })
})

describe("validateLinkInput", () => {
  it("asks who the link is for", () => {
    expect(validateLinkInput({ label: "", days: 7 })).toBe(
      "Escribe para quién es el enlace, así lo reconoces después.",
    )
    expect(validateLinkInput({ label: "   ", days: 7 })).toBe(LINK_MESSAGES.label)
  })

  it("asks for 1 to 30 days", () => {
    expect(validateLinkInput({ label: "Seba", days: 31 })).toBe("Elige cuántos días dura el enlace, entre 1 y 30.")
    expect(validateLinkInput({ label: "Seba", days: 0 })).toBe(LINK_MESSAGES.days)
    expect(validateLinkInput({ label: "Seba", days: 1.5 })).toBe(LINK_MESSAGES.days)
  })

  it("accepts a label and 1 to 30 days", () => {
    expect(validateLinkInput({ label: "Seba y Flo", days: 7 })).toBeNull()
    expect(validateLinkInput({ label: "Abuela", days: 30 })).toBeNull()
  })
})

describe("linkStatus", () => {
  const now = new Date("2026-11-30T12:00:00Z")
  it("is revoked, expired or active", () => {
    expect(linkStatus({ expiresAt: new Date("2026-12-07T00:00:00Z"), revokedAt: now }, now)).toBe("revoked")
    expect(linkStatus({ expiresAt: new Date("2026-11-30T11:59:59Z"), revokedAt: null }, now)).toBe("expired")
    expect(linkStatus({ expiresAt: new Date("2026-12-07T00:00:00Z"), revokedAt: null }, now)).toBe("active")
  })
})
