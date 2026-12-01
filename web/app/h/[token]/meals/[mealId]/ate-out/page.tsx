import { AteOutView } from "@/components/views/ate-out-view"
import { sharedScreen } from "@/components/views/load"

export default async function Page(props: PageProps<"/h/[token]/meals/[mealId]/ate-out">) {
  const { token, mealId } = await props.params
  return sharedScreen(token, "mark_ate_out", (ctx) => <AteOutView ctx={ctx} mealId={mealId} />)
}
