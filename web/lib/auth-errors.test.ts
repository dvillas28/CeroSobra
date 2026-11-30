import { describe, expect, it } from "vitest"

import { authErrorMessage, nameFromEmail, validateCredentials } from "@/lib/auth-errors"

describe("validateCredentials", () => {
  it("asks for both fields", () => {
    expect(validateCredentials("", "12345678", "sign-in")).toBe(
      "Escribe tu correo y tu contraseña para continuar.",
    )
    expect(validateCredentials("cami@correo.cl", "  ", "sign-in")).toBe(
      "Escribe tu correo y tu contraseña para continuar.",
    )
  })

  it("checks the email shape", () => {
    expect(validateCredentials("cami", "12345678", "sign-up")).toBe(
      "Revisa el correo: debe tener la forma nombre@correo.cl.",
    )
  })

  it("asks for 8 characters only when signing up", () => {
    expect(validateCredentials("cami@correo.cl", "1234567", "sign-up")).toBe(
      "Usa una contraseña de al menos 8 caracteres.",
    )
    expect(validateCredentials("cami@correo.cl", "1234567", "sign-in")).toBeNull()
  })

  it("accepts valid credentials", () => {
    expect(validateCredentials(" cami@correo.cl ", "12345678", "sign-up")).toBeNull()
  })
})

describe("authErrorMessage", () => {
  it("maps Better Auth codes to interface copy", () => {
    expect(authErrorMessage("USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL")).toBe(
      "Ese correo ya tiene una cuenta. Inicia sesión con él.",
    )
    expect(authErrorMessage("USER_ALREADY_EXISTS")).toBe(
      "Ese correo ya tiene una cuenta. Inicia sesión con él.",
    )
    expect(authErrorMessage("PASSWORD_TOO_SHORT")).toBe("Usa una contraseña de al menos 8 caracteres.")
    expect(authErrorMessage("INVALID_EMAIL_OR_PASSWORD")).toBe(
      "El correo o la contraseña no coinciden. Revísalos y vuelve a intentarlo.",
    )
    expect(authErrorMessage("INVALID_EMAIL")).toBe("Revisa el correo: debe tener la forma nombre@correo.cl.")
  })

  it("falls back to the unexpected error", () => {
    expect(authErrorMessage(undefined)).toBe("Algo falló y no guardamos el cambio. Vuelve a intentarlo en un momento.")
  })
})

describe("nameFromEmail", () => {
  it("uses the part before the @", () => {
    expect(nameFromEmail("Cami.Rojas@correo.cl")).toBe("Cami.Rojas")
  })
})
