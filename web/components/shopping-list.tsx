import { Archive, Flag, Info, Lock, Printer, ShoppingBasket } from "lucide-react"
import Link from "next/link"

import { BuildCartButton } from "@/components/build-cart-button"
import { ListItem } from "@/components/list-item"
import { buttonVariants } from "@/components/ui/button"
import { CART_MESSAGES } from "@/lib/cart-link"
import { emptyCartReason, type ShoppingList as List } from "@/lib/shopping-list"

export type ListPermissions = { canMarkHave: boolean; canBuildCart: boolean }

/** How the list is seen: by the owner (/week) or through a shared link (/h/{token}). */
export type ListAccess = { base: string; token?: string; notAllowed?: string }

function Section({
  icon: Icon,
  title,
  help,
  children,
}: {
  icon: typeof Archive
  title: string
  help?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
      <div className="flex flex-col gap-1">
        <h2 className="flex items-center gap-2 text-title">
          <Icon className="size-6 stroke-[1.75]" aria-hidden />
          {title}
        </h2>
        {help && <p className="text-sm text-muted-foreground">{help}</p>}
      </div>
      {children}
    </section>
  )
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`
}

/** Wireframe 5 and DESIGN.md §6.3: products by category, staples, pending and the summary. */
export function ShoppingList({
  list,
  weekId,
  permissions,
  access = { base: "/week" },
}: {
  list: List
  weekId: string
  permissions: ListPermissions
  access?: ListAccess
}) {
  const marked = [...list.toBuy.flatMap((g) => g.items), ...list.staples].filter((i) => i.alreadyHave).length
  const cartEmpty = list.cart.length === 0

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div className="flex flex-col gap-6">
        {list.toBuy.length > 0 && (
          <Section icon={ShoppingBasket} title="Para comprar">
            {list.toBuy.map((group) => (
              <div key={group.category} className="flex flex-col gap-1">
                <h3 className="border-b border-border pb-1 text-sm font-bold text-muted-foreground">
                  {group.category}
                </h3>
                <ul className="flex flex-col">
                  {group.items.map((item) => (
                    <ListItem
                      key={item.code}
                      item={item}
                      weekId={weekId}
                      canMarkHave={permissions.canMarkHave}
                      token={access.token}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        )}

        {list.staples.length > 0 && (
          <Section
            icon={Archive}
            title="Básicos de la despensa"
            help='Vienen marcados como "ya lo tengo". Desmárcalos si se te acabaron.'
          >
            <ul className="flex flex-col">
              {list.staples.map((item) => (
                <ListItem
                  key={item.code}
                  item={item}
                  weekId={weekId}
                  canMarkHave={permissions.canMarkHave}
                  token={access.token}
                />
              ))}
            </ul>
          </Section>
        )}

        {list.pending.length > 0 && (
          <Section icon={Flag} title="Ya en casa por un plato pendiente">
            <ul className="flex flex-col">
              {list.pending.map((item) => (
                <ListItem key={item.code} item={item} weekId={weekId} canMarkHave={false} pending />
              ))}
            </ul>
          </Section>
        )}
      </div>

      <aside className="flex flex-col gap-4 lg:sticky lg:top-8">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 md:p-6">
          <p className="text-body-lg">
            <span className="font-display text-display tabular-nums">{list.cart.length}</span>{" "}
            {list.cart.length === 1 ? "producto va al carrito" : "productos van al carrito"}
            <span className="block text-base text-muted-foreground">
              {plural(marked, 'marcado como "ya lo tengo"', 'marcados como "ya lo tengo"')}
            </span>
          </p>
          {permissions.canBuildCart && (
            <BuildCartButton
              weekId={weekId}
              token={access.token}
              disabled={cartEmpty}
              disabledReason={
                cartEmpty
                  ? emptyCartReason(list) === "in-home"
                    ? CART_MESSAGES.inHome
                    : CART_MESSAGES.nothing
                  : undefined
              }
            />
          )}
          {access.notAllowed && (
            <p className="flex items-start gap-2 text-sm text-muted-foreground">
              <Lock className="mt-0.5 size-4 shrink-0 stroke-[1.75]" aria-hidden />
              {access.notAllowed}
            </p>
          )}
          <p className="text-sm text-muted-foreground">Abre tu carrito en jumbo.cl. Precio y stock los ves allá.</p>
        </div>

        <div className="flex flex-col gap-1">
          <Link href={`${access.base}/list/print`} className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
            <Printer aria-hidden />
            Imprimir lista
          </Link>
          <p className="text-sm text-muted-foreground">
            Imprime la lista o guárdala como PDF para comprar en cualquier tienda.
          </p>
        </div>

        <p className="flex items-start gap-2 rounded-lg bg-muted p-4 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 stroke-[1.75]" aria-hidden />
          &quot;Te sobrarán&quot; es lo que queda del envase después del menú. El menú intenta usar envases completos.
        </p>
      </aside>
    </div>
  )
}
