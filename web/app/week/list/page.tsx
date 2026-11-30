import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { ShoppingList } from "@/components/shopping-list"
import { BUILD_STEPS, StepsIndicator } from "@/components/steps-indicator"
import { buttonVariants } from "@/components/ui/button"
import { loadShoppingList } from "@/lib/db/queries/purchases"
import { findActiveWeekId } from "@/lib/db/queries/week"
import { nextOwnerRoute, requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Lista de compras · CeroSobra" }

export default async function Page() {
  const { householdId } = await requireOwner()
  const weekId = await findActiveWeekId(householdId)
  if (!weekId) redirect(await nextOwnerRoute(householdId))

  const { list } = await loadShoppingList(weekId)
  const empty = list.toBuy.length === 0 && list.staples.length === 0 && list.pending.length === 0

  return (
    <main className="flex flex-col gap-8">
      <StepsIndicator steps={BUILD_STEPS} current={1} />

      <div className="flex flex-col gap-1">
        <h1 className="text-display">Lista de compras</h1>
        <p className="text-base text-muted-foreground">
          Cada producto dice para qué comida es. Marca lo que ya tienes y no irá al carrito.
        </p>
      </div>

      {empty ? (
        <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-input bg-muted p-6">
          <p className="text-body-lg">Todavía no hay nada que comprar: ninguna de las comidas que quedan tiene plato.</p>
          <Link href="/week/menu" className={buttonVariants()}>
            Ir al menú
          </Link>
        </div>
      ) : (
        <ShoppingList list={list} weekId={weekId} permissions={{ canMarkHave: true, canBuildCart: true }} />
      )}
    </main>
  )
}
