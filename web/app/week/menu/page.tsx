import type { Metadata } from "next"

import { ownerContext } from "@/components/views/load"
import { MenuView } from "@/components/views/menu-view"

export const metadata: Metadata = { title: "Menú de la semana · CeroSobra" }

export default async function Page(props: PageProps<"/week/menu">) {
  return <MenuView ctx={await ownerContext()} search={await props.searchParams} />
}
