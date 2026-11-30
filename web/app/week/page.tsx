import { redirect } from "next/navigation"

// Mi semana arrives with the week tracking phase; until then the menu is the week's home.
export default function Page() {
  redirect("/week/menu")
}
