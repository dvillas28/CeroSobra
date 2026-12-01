"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { BrandMark } from "@/components/brand-mark"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { type AuthMode, authErrorMessage, nameFromEmail, validateCredentials } from "@/lib/auth-errors"

const COPY = {
  "sign-up": {
    title: "Crea tu cuenta",
    help: "Con tu cuenta guardas tu hogar, la rutina y el menú de cada semana.",
    submit: "Crear cuenta",
    switchText: "¿Ya tienes cuenta?",
    switchLink: "Inicia sesión",
    switchHref: "/sign-in",
  },
  "sign-in": {
    title: "Inicia sesión",
    help: null,
    submit: "Iniciar sesión",
    switchText: "¿No tienes cuenta?",
    switchLink: "Crea una",
    switchHref: "/sign-up",
  },
} as const

export function AuthForm({ mode }: { mode: AuthMode }) {
  const copy = COPY[mode]
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get("email") ?? "").trim()
    const password = String(form.get("password") ?? "")

    const invalid = validateCredentials(email, password, mode)
    if (invalid) {
      setError(invalid)
      return
    }

    setPending(true)
    setError(null)
    const { error: authError } =
      mode === "sign-up"
        ? await authClient.signUp.email({ email, password, name: nameFromEmail(email) })
        : await authClient.signIn.email({ email, password })
    if (authError) {
      setError(authErrorMessage(authError.code))
      setPending(false)
      return
    }
    // "/" sends the owner to the first unfinished step.
    router.replace("/")
    router.refresh()
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[440px] flex-col justify-center gap-8 px-4 py-12">
      <Link href="/" className="flex w-fit items-center gap-2.5 font-display text-title text-foreground">
        <BrandMark />
        CeroSobra
      </Link>

      <div className="flex flex-col gap-2">
        <h1 className="text-display">{copy.title}</h1>
        {copy.help && <p className="text-body-lg text-muted-foreground">{copy.help}</p>}
      </div>

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
        <FieldGroup>
          <Field data-invalid={error ? true : undefined}>
            <FieldLabel htmlFor="email">Correo</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={error ? true : undefined}
            />
          </Field>
          <Field data-invalid={error ? true : undefined}>
            <FieldLabel htmlFor="password">Contraseña</FieldLabel>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
              aria-invalid={error ? true : undefined}
              aria-describedby={mode === "sign-up" ? "password-help" : undefined}
            />
            {mode === "sign-up" && (
              <FieldDescription id="password-help">Al menos 8 caracteres.</FieldDescription>
            )}
          </Field>
          {error && <FieldError>{error}</FieldError>}
        </FieldGroup>

        <Button type="submit" disabled={pending} className="w-full">
          {copy.submit}
        </Button>
      </form>

      <p className="text-base">
        {copy.switchText}{" "}
        <Link href={copy.switchHref} className="font-bold text-secondary-foreground underline underline-offset-4">
          {copy.switchLink}
        </Link>
      </p>
    </main>
  )
}
