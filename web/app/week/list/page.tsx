import type { Metadata } from "next"

import { ListView } from "@/components/views/list-view"
import { ownerContext } from "@/components/views/load"

export const metadata: Metadata = { title: "Lista de compras · CeroSobra" }

export default async function Page() {
  return <ListView ctx={await ownerContext()} />
}
