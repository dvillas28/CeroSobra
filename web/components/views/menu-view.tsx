import { CircleAlert, Info } from "lucide-react"
import Link from "next/link"

import { PwaInstallNotice } from "@/components/pwa-install"
import { RebuildMenuButton } from "@/components/rebuild-menu-button"
import { BUILD_STEPS, StepsIndicator } from "@/components/steps-indicator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { buttonVariants } from "@/components/ui/button"
import { allows, type ViewContext } from "@/components/views/context"
import { WeekGrid } from "@/components/week-grid"
import { addDays, formatDay } from "@/lib/dates"
import { loadMaxRepeats } from "@/lib/db/queries/household"
import { loadWeekState } from "@/lib/db/queries/week"
import { toSharedMeals } from "@/lib/shared-view"
import { eatsSomeone } from "@/lib/week-builder"

const MESSAGES = {
  ready: "Tu menú está listo. Revísalo y cambia lo que no te guste.",
  invalid:
    "No pudimos armar un menú que cumpla todas tus reglas. Vuelve a intentarlo; si sigue fallando, revisa las restricciones o el tiempo para cocinar.",
  repeated:
    "Repetimos el menú de la semana pasada. Los platos que no calzan con la rutina de esta semana quedaron sin plato: cámbialos o vuelve a armar esas comidas.",
  unavailable: "No pudimos conectarnos para armar el menú. Revisa tu conexión y vuelve a intentarlo.",
}

/** Menú de la semana (wireframe 3). Through a link, "Cambiar plato" only with that permission. */
export async function MenuView({
  ctx,
  search,
}: {
  ctx: ViewContext
  search: { changed?: string | string[]; repeated?: string | string[] }
}) {
  const { changed, repeated } = search
  const owner = allows(ctx, "manage_household")
  const [state, maxRepeats] = await Promise.all([loadWeekState(ctx.weekId), loadMaxRepeats(ctx.viewer.householdId)])
  const { week } = state
  const meals = toSharedMeals(state.meals)
  const missing = state.meals.filter((m) => m.state === "planned" && !m.dish && eatsSomeone(m))
  const changedMeal = typeof changed === "string" ? meals.find((m) => m.id === changed) : undefined
  const problem = repeated && missing.length > 0
    ? MESSAGES.repeated
    : missing.some((m) => m.buildError === "unavailable")
    ? MESSAGES.unavailable
    : missing.length > 0
      ? MESSAGES.invalid
      : null

  return (
    <main className="flex flex-col gap-8">
      {owner && <StepsIndicator steps={BUILD_STEPS} current={0} />}

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-display">Menú de la semana</h1>
          <p className="text-base text-muted-foreground">
            {formatDay(week.start)} – {formatDay(addDays(week.start, 6))} · {meals.length}{" "}
            {meals.length === 1 ? "comida en casa" : "comidas en casa"}
          </p>
        </div>
        <Link href={`${ctx.base}/list`} className={buttonVariants({ className: "w-full md:w-fit" })}>
          Ver lista de compras
        </Link>
      </div>

      {problem ? (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertDescription className="flex flex-col gap-3">
            <span>{problem}</span>
            {owner && <RebuildMenuButton weekId={week.id} />}
          </AlertDescription>
        </Alert>
      ) : (
        <p role="status" className="text-body-lg text-secondary-foreground">
          {changedMeal?.dish ? `Cambiaste a ${changedMeal.dish.name}: la lista se recalculó.` : MESSAGES.ready}
        </p>
      )}

      {owner && !problem && meals.some((meal) => meal.dish) && <PwaInstallNotice />}

      <WeekGrid
        start={week.start}
        meals={meals}
        createdAt={week.createdAt}
        canChangeDish={allows(ctx, "change_dish")}
        base={ctx.base}
      />

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 stroke-[1.75]" aria-hidden />
        &quot;Mismo plato&quot;: se repite como máximo {maxRepeats} {maxRepeats === 1 ? "vez" : "veces"} en la semana.
        Cada cambio recalcula la lista y los destinos.
      </p>
    </main>
  )
}
