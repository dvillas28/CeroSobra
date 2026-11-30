/** Copy from docs/diseno/textos-interfaz.md, "Mensajes de error". */
export const AUTH_MESSAGES = {
  empty: "Escribe tu correo y tu contraseña para continuar.",
  invalidEmail: "Revisa el correo: debe tener la forma nombre@correo.cl.",
  shortPassword: "Usa una contraseña de al menos 8 caracteres.",
  emailTaken: "Ese correo ya tiene una cuenta. Inicia sesión con él.",
  wrongCredentials: "El correo o la contraseña no coinciden. Revísalos y vuelve a intentarlo.",
  unexpected: "Algo falló y no guardamos el cambio. Vuelve a intentarlo en un momento.",
} as const

export const MIN_PASSWORD_LENGTH = 8

export type AuthMode = "sign-in" | "sign-up"

export function validateCredentials(email: string, password: string, mode: AuthMode): string | null {
  const trimmed = email.trim()
  if (!trimmed || !password.trim()) return AUTH_MESSAGES.empty
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return AUTH_MESSAGES.invalidEmail
  if (mode === "sign-up" && password.length < MIN_PASSWORD_LENGTH) return AUTH_MESSAGES.shortPassword
  return null
}

/** Maps a Better Auth error code to interface copy. */
export function authErrorMessage(code: string | undefined): string {
  switch (code) {
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return AUTH_MESSAGES.emailTaken
    case "PASSWORD_TOO_SHORT":
      return AUTH_MESSAGES.shortPassword
    case "INVALID_EMAIL_OR_PASSWORD":
      return AUTH_MESSAGES.wrongCredentials
    case "INVALID_EMAIL":
      return AUTH_MESSAGES.invalidEmail
    default:
      return AUTH_MESSAGES.unexpected
  }
}

/** Better Auth requires a name; the app only asks for email and password. */
export function nameFromEmail(email: string): string {
  return email.trim().split("@")[0]
}
