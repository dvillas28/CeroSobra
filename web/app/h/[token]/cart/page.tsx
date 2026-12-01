import { CartView } from "@/components/views/cart-view"
import { sharedScreen } from "@/components/views/load"

export default async function Page(props: PageProps<"/h/[token]/cart">) {
  const { token } = await props.params
  return sharedScreen(token, "view", (ctx) => <CartView ctx={ctx} />)
}
