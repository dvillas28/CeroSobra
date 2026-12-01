import { ListView } from "@/components/views/list-view"
import { sharedScreen } from "@/components/views/load"

export default async function Page(props: PageProps<"/h/[token]/list">) {
  const { token } = await props.params
  return sharedScreen(token, "view", (ctx) => <ListView ctx={ctx} />)
}
