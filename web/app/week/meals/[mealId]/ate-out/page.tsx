import type { Metadata } from "next"

import { AteOutView } from "@/components/views/ate-out-view"
import { ownerContext } from "@/components/views/load"

export const metadata: Metadata = { title: "Comí afuera · CeroSobra" }

export default async function Page(props: PageProps<"/week/meals/[mealId]/ate-out">) {
  const { mealId } = await props.params
  return <AteOutView ctx={await ownerContext()} mealId={mealId} />
}
