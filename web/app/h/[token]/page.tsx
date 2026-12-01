import { sharedScreen } from "@/components/views/load"
import { WeekView } from "@/components/views/week-view"

export default async function Page(props: PageProps<"/h/[token]">) {
  const { token } = await props.params
  const search = await props.searchParams
  return sharedScreen(token, "view", (ctx) => (
    <>
      {search.preview !== undefined && (
        <p role="status" className="text-body-lg text-secondary-foreground">
          Estás viendo la semana como el resto de la casa
        </p>
      )}
      <WeekView ctx={ctx} search={search} />
    </>
  ))
}
