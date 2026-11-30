import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { PrintButton } from "@/components/print-button"
import { buttonVariants } from "@/components/ui/button"
import { formatDay } from "@/lib/dates"
import { loadShoppingList } from "@/lib/db/queries/purchases"
import { findActiveWeekId } from "@/lib/db/queries/week"
import { formatPackage } from "@/lib/format"
import type { ListItem } from "@/lib/shopping-list"
import { nextOwnerRoute, requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Imprimir lista · CeroSobra" }

function PrintGroup({ title, items }: { title: string; items: ListItem[] }) {
  if (items.length === 0) return null
  return (
    <section className="flex break-inside-avoid flex-col gap-2">
      <h2 className="border-b border-border pb-1 text-title">{title}</h2>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.code} className="flex items-baseline justify-between gap-4 text-base">
            <span>
              <span aria-hidden className="mr-2 inline-block size-4 rounded-sm border border-input align-middle" />
              <span className="font-bold">{item.entry.ingredient}</span>
              <span className="text-muted-foreground"> · {formatPackage(item.entry)}</span>
            </span>
            <span className="font-bold tabular-nums">×{item.packages}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** SPEC.md §5.4 "Imprimir lista": by category, with package counts, without SKU or links. */
export default async function Page() {
  const { householdId } = await requireOwner()
  const weekId = await findActiveWeekId(householdId)
  if (!weekId) redirect(await nextOwnerRoute(householdId))

  const { state, list } = await loadShoppingList(weekId)
  const toBuy = (items: ListItem[]) => items.filter((i) => !i.alreadyHave && i.packages > 0)

  return (
    <main className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link href="/week/list" className={buttonVariants({ variant: "link", className: "px-0" })}>
          <ArrowLeft aria-hidden />
          Volver a la lista
        </Link>
        <PrintButton />
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-display">Lista de compras</h1>
        <p className="text-base text-muted-foreground">semana del {formatDay(state.week.start)}</p>
      </div>

      <div className="flex flex-col gap-6">
        {list.toBuy.map((group) => (
          <PrintGroup key={group.category} title={group.category} items={toBuy(group.items)} />
        ))}
        <PrintGroup title="Básicos que te faltan" items={toBuy(list.staples)} />
      </div>
    </main>
  )
}
