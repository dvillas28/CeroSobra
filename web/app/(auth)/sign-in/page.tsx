import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AuthForm } from "@/components/auth-form"
import { getSession } from "@/lib/session"

export const metadata: Metadata = { title: "Inicia sesión · CeroSobra" }

export default async function Page() {
  if (await getSession()) redirect("/")
  return <AuthForm mode="sign-in" />
}
