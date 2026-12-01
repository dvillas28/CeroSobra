import Link from "next/link"

import { ShoppingList } from "@/components/shopping-list"
import { BUILD_STEPS, StepsIndicator } from "@/components/steps-indicator"
import { buttonVariants } from "@/components/ui/button"
import { allows, tokenOf, type ViewContext } from "@/components/views/context"
import { loadShoppingList } from "@/lib/db/queries/purchases"
import { notAllowedMessage } from "@/lib/permissions"

/** Lista de compras (wireframe 5), with the viewer's "Ya lo tengo" and cart permissions. */
export async function ListView({ ctx }: { ctx: ViewContext }) {
  const { viewer, base, weekId } = ctx
  const { list } = await loadShoppingList(weekId)
  const permissions = { canMarkHave: allows(ctx, "mark_have"), canBuildCart: allows(ctx, "build_cart") }
  const notAllowed =
    viewer.kind === "link" && !permissions.canBuildCart
      ? notAllowedMessage(["build_cart"], viewer.ownerAlias)
      : undefined
  const empty = list.toBuy.length === 0 && list.staples.length === 0 && list.pending.length === 0

  return (
    <main className="flex flex-col gap-8">
      {viewer.kind === "owner" && <StepsIndicator steps={BUILD_STEPS} current={1} />}

      <div className="flex flex-col gap-1">
        <h1 className="text-display">Lista de compras</h1>
        <p className="text-base text-muted-foreground">
          Cada producto dice para qué comida es. Marca lo que ya tienes y no irá al carrito.
        </p>
      </div>

      {empty ? (
        <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-input bg-muted p-6">
          <p className="text-body-lg">Todavía no hay nada que comprar: ninguna de las comidas que quedan tiene plato.</p>
          <Link href={`${base}/menu`} className={buttonVariants()}>
            Ir al menú
          </Link>
        </div>
      ) : (
        <ShoppingList
          list={list}
          weekId={weekId}
          permissions={permissions}
          access={{ base, token: tokenOf(ctx), notAllowed }}
        />
      )}
    </main>
  )
}
