import { ChangeView } from "@/components/views/change-view"
import { sharedScreen } from "@/components/views/load"

export default async function Page(props: PageProps<"/h/[token]/meals/[mealId]/change">) {
  const { token, mealId } = await props.params
  const { from } = await props.searchParams
  return sharedScreen(token, "change_dish", (ctx) => <ChangeView ctx={ctx} mealId={mealId} fromParam={from} />)
}
