import type { Metadata } from "next"

import { ChangeView } from "@/components/views/change-view"
import { ownerContext } from "@/components/views/load"

export const metadata: Metadata = { title: "Cambiar plato · CeroSobra" }

export default async function Page(props: PageProps<"/week/meals/[mealId]/change">) {
  const { mealId } = await props.params
  const { from } = await props.searchParams
  return <ChangeView ctx={await ownerContext()} mealId={mealId} fromParam={from} />
}
