import type { Metadata } from "next"

import { ownerContext } from "@/components/views/load"
import { MoveView } from "@/components/views/move-view"

export const metadata: Metadata = { title: "Correr plato · CeroSobra" }

export default async function Page(props: PageProps<"/week/meals/[mealId]/move">) {
  const { mealId } = await props.params
  return <MoveView ctx={await ownerContext()} mealId={mealId} />
}
