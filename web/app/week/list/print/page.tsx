import type { Metadata } from "next"

import { ownerContext } from "@/components/views/load"
import { PrintView } from "@/components/views/print-view"

export const metadata: Metadata = { title: "Imprimir lista · CeroSobra" }

export default async function Page() {
  return <PrintView ctx={await ownerContext()} />
}
