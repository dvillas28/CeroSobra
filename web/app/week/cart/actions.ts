"use server"

import { redirect } from "next/navigation"

import { buildCartUrl, CART_MESSAGES } from "@/lib/cart-link"
import { isMealPast } from "@/lib/dates"
import { loadShoppingList, recordPurchase } from "@/lib/db/queries/purchases"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { emptyCartReason } from "@/lib/shopping-list"
import { isActiveWeekOf } from "@/lib/db/queries/week"
import { revalidateWeek } from "@/lib/revalidate"
import { authorize, weekBase } from "@/lib/viewer"

/**
 * "Armar carrito en Jumbo": builds the link from the current list, saves the purchase
 * (once, even after a double click) and opens the cart page.
 */
export async function buildCart(weekId: string, token?: string): Promise<{ error: string } | void> {
  const viewer = await authorize(token, "build_cart")
  if ("error" in viewer) return viewer
  if (!(await isActiveWeekOf(viewer.householdId, weekId))) return { error: PEOPLE_MESSAGES.unexpected }
  const now = new Date()
  const { state, list } = await loadShoppingList(weekId, now)
  if (list.cart.length === 0) {
    return { error: emptyCartReason(list) === "in-home" ? CART_MESSAGES.inHome : CART_MESSAGES.nothing }
  }

  try {
    const items = list.cart.map(({ code, sku, qty }) => ({ code, sku, qty }))
    const url = buildCartUrl(items)
    if (!url) return { error: CART_MESSAGES.nothing }
    const mealIds = state.meals
      .filter((m) => m.dish && m.state === "planned" && !isMealPast(m, now))
      .map((m) => m.id)
    await recordPurchase({ weekId, items, url, mealIds })
  } catch (error) {
    console.error("Cart build failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  revalidateWeek()
  redirect(`${weekBase(viewer)}/cart`)
}
