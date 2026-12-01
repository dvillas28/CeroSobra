import { sharedScreen } from "@/components/views/load"
import { PrintView } from "@/components/views/print-view"

export default async function Page(props: PageProps<"/h/[token]/list/print">) {
  const { token } = await props.params
  return sharedScreen(token, "view", (ctx) => <PrintView ctx={ctx} />)
}
