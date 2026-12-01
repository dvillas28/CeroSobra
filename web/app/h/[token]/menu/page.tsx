import { sharedScreen } from "@/components/views/load"
import { MenuView } from "@/components/views/menu-view"

export default async function Page(props: PageProps<"/h/[token]/menu">) {
  const { token } = await props.params
  const search = await props.searchParams
  return sharedScreen(token, "view", (ctx) => <MenuView ctx={ctx} search={search} />)
}
