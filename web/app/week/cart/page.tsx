import { ArrowLeft, Check, House } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { CartSummary, type SentItem } from "@/components/cart-summary"
import { BUILD_STEPS, StepsIndicator } from "@/components/steps-indicator"
import { buttonVariants } from "@/components/ui/button"
import { CATEGORIES, getEntry } from "@/lib/catalog"
import { loadPurchases } from "@/lib/db/queries/purchases"
import { findActiveWeekId, loadWeekState } from "@/lib/db/queries/week"
import { nextOwnerRoute, requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Carrito en Jumbo · CeroSobra" }

export default async function Page() {
  const { householdId } = await requireOwner()
  const weekId = await findActiveWeekId(householdId)
  if (!weekId) redirect(await nextOwnerRoute(householdId))

  const [purchases, state] = await Promise.all([loadPurchases(weekId), loadWeekState(weekId)])
  const last = purchases[0]
  if (!last) redirect("/week/list")

  // Each product's destinations are the meals this purchase covers that use it.
  const covered = state.meals.filter((m) => last.mealIds.includes(m.id))
  const items: SentItem[] = last.items.flatMap(({ code, qty }) => {
    const entry = getEntry(code)
    if (!entry) return []
    const destinations = covered
      .filter((m) => m.dish?.ingredients.some((i) => i.code === code))
      .map((m) => ({ date: m.date, meal: m.meal }))
    return [{ code, qty, entry, destinations }]
  })
  // The purchase is stored sorted by SKU; show it in the list's order.
  items.sort(
    (a, b) =>
      Number(a.entry.staple) - Number(b.entry.staple) ||
      CATEGORIES.indexOf(a.entry.category) - CATEGORIES.indexOf(b.entry.category) ||
      a.entry.ingredient.localeCompare(b.entry.ingredient, "es"),
  )

  return (
    <main className="flex flex-col gap-8">
      <StepsIndicator steps={BUILD_STEPS} current={2} />

      <div className="flex flex-col gap-1">
        <h1 className="text-display">Tu carrito está listo</h1>
        <p className="text-base text-muted-foreground">
          Abre el enlace para ver los productos en tu carrito de Jumbo. Ahí confirmas y pagas.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <CartSummary url={last.url} items={items} />

        <aside className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
            <p className="flex items-center gap-2 text-title">
              <Check className="size-6 stroke-[2]" aria-hidden />
              Guardamos tu compra
            </p>
            <p className="text-base">
              Si cambias un plato durante la semana, el próximo carrito traerá solo lo que falta.
            </p>
            <Link href="/week" className={buttonVariants({ variant: "outline", className: "w-full" })}>
              <House aria-hidden />
              Ir a Mi semana
            </Link>
          </div>
          <Link href="/week/list" className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
            <ArrowLeft aria-hidden />
            Volver a la lista
          </Link>
        </aside>
      </div>
    </main>
  )
}
