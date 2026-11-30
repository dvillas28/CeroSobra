import Link from "next/link"
import { redirect } from "next/navigation"

import { buttonVariants } from "@/components/ui/button"
import { getSession, nextOwnerRoute, requireOwner } from "@/lib/session"

export default async function Page() {
  if (await getSession()) {
    const { householdId } = await requireOwner()
    redirect(await nextOwnerRoute(householdId))
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[1120px] flex-col justify-center gap-8 px-4 py-12 md:px-8">
      <div className="flex max-w-[65ch] flex-col gap-4">
        <h1 className="text-display">CeroSobra</h1>
        <p className="text-body-lg text-muted-foreground">
          Arma el menú de tu semana y compra solo lo que necesita. Cada producto de la lista sabe
          para qué comida es.
        </p>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Link href="/sign-up" className={buttonVariants()}>
          Crear cuenta
        </Link>
        <p className="text-base">
          Ya tengo cuenta:{" "}
          <Link href="/sign-in" className="font-bold text-secondary-foreground underline underline-offset-4">
            Iniciar sesión
          </Link>
        </p>
      </div>
    </main>
  )
}
