import { randomBytes } from "node:crypto"

/** Copy from docs/diseno/textos-interfaz.md. */
export const LINK_MESSAGES = {
  label: "Escribe para quién es el enlace, así lo reconoces después.",
  days: "Elige cuántos días dura el enlace, entre 1 y 30.",
  inactiveTitle: "Este enlace ya no está activo",
  inactive: "Venció o lo revocó quien te lo compartió. Pídele un enlace nuevo para ver el menú de la semana.",
} as const

export const DEFAULT_LINK_DAYS = 7
export const LINK_DAY_OPTIONS = [1, 3, 7, 14, 30] as const
export const MAX_LABEL_LENGTH = 60

/** 16 random bytes in base64url: 22 characters, not guessable (design §5.9). */
export function generateShareToken(): string {
  return randomBytes(16).toString("base64url")
}

export function validateLinkInput(i: { label: string; days: number }): string | null {
  if (!i.label.trim()) return LINK_MESSAGES.label
  if (!Number.isInteger(i.days) || i.days < 1 || i.days > 30) return LINK_MESSAGES.days
  return null
}

export type LinkStatus = "active" | "expired" | "revoked"

export function linkStatus(link: { expiresAt: Date; revokedAt: Date | null }, now: Date): LinkStatus {
  if (link.revokedAt) return "revoked"
  if (link.expiresAt.getTime() <= now.getTime()) return "expired"
  return "active"
}
