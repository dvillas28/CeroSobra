import type { Metadata } from "next"

import { CartView } from "@/components/views/cart-view"
import { ownerContext } from "@/components/views/load"

export const metadata: Metadata = { title: "Carrito en Jumbo · CeroSobra" }

export default async function Page() {
  return <CartView ctx={await ownerContext()} />
}
