import { ArrowUpRight, CircleCheck, TriangleAlert } from "lucide-react"

import { CopyLinkButton } from "@/components/copy-link-button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { buttonVariants } from "@/components/ui/button"
import { CART_MESSAGES } from "@/lib/cart-link"
import { formatPackage, slotLabel } from "@/lib/format"
import type { CatalogEntry, Slot } from "@/lib/types"

export type SentItem = { code: string; qty: number; entry: CatalogEntry; destinations: Slot[] }

/** Wireframe 6: the link, the fixed warning and the list that was sent, with each product page as plan B. */
export function CartSummary({ url, items }: { url: string; items: SentItem[] }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <a href={url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ className: "w-full sm:w-fit" })}>
            <ArrowUpRight aria-hidden />
            Abrir carrito en Jumbo
          </a>
          <CopyLinkButton url={url} />
        </div>
        <p className="text-sm break-all text-muted-foreground">{url}</p>
      </div>

      <Alert variant="warning">
        <TriangleAlert aria-hidden />
        <AlertDescription className="font-bold text-foreground">{CART_MESSAGES.warning}</AlertDescription>
      </Alert>

      <section className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
        <div className="flex flex-col gap-1">
          <h2 className="flex items-center gap-2 text-title">
            <CircleCheck className="size-6 stroke-[1.75]" aria-hidden />
            Lista enviada ({items.length} {items.length === 1 ? "producto" : "productos"})
          </h2>
          <p className="text-sm text-muted-foreground">Si el carrito llega vacío o falta algo, agrégalo desde su ficha.</p>
        </div>
        <ul className="flex flex-col divide-y divide-border">
          {items.map((item) => (
            <li key={item.code} className="flex items-start justify-between gap-3 py-3">
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-base">
                  <span className="font-bold">{item.entry.ingredient}</span>
                  <span className="text-muted-foreground"> · {formatPackage(item.entry)}</span>
                </p>
                {item.destinations.length > 0 && (
                  <p className="text-sm text-muted-foreground">
                    para {item.destinations.map((s) => slotLabel(s).toLowerCase()).join(", ")}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-base font-bold tabular-nums" aria-label={item.qty === 1 ? "1 envase" : `${item.qty} envases`}>
                  ×{item.qty}
                </span>
                <a
                  href={item.entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "link", className: "px-0" })}
                  aria-label={`Ver ficha de ${item.entry.ingredient}`}
                >
                  Ver ficha
                  <ArrowUpRight aria-hidden />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
