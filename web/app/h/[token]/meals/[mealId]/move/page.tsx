import { sharedScreen } from "@/components/views/load"
import { MoveView } from "@/components/views/move-view"

export default async function Page(props: PageProps<"/h/[token]/meals/[mealId]/move">) {
  const { token, mealId } = await props.params
  return sharedScreen(token, "mark_ate_out", (ctx) => <MoveView ctx={ctx} mealId={mealId} />)
}
