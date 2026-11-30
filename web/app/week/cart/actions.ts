"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { buildCartUrl, CART_MESSAGES } from "@/lib/cart-link"
import { isMealPast } from "@/lib/dates"
import { loadShoppingList, recordPurchase } from "@/lib/db/queries/purchases"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { emptyCartReason } from "@/lib/shopping-list"
import { ownedActiveWeek } from "@/lib/session"

/**
 * "Armar carrito en Jumbo": builds the link from the current list, saves the purchase
 * (once, even after a double click) and opens the cart page.
 */
export async function buildCart(weekId: string): Promise<{ error: string } | void> {
  if (!(await ownedActiveWeek(weekId))) return { error: PEOPLE_MESSAGES.unexpected }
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
  revalidatePath("/week/list")
  redirect("/week/cart")
}
