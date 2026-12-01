import type { Metadata } from "next"

import { ownerContext } from "@/components/views/load"
import { WeekView } from "@/components/views/week-view"

export const metadata: Metadata = { title: "Mi semana · CeroSobra" }

export default async function Page(props: PageProps<"/week">) {
  return <WeekView ctx={await ownerContext()} search={await props.searchParams} />
}
