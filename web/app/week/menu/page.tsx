import { CircleAlert, Info } from "lucide-react"
import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { RebuildMenuButton } from "@/components/rebuild-menu-button"
import { StepsIndicator } from "@/components/steps-indicator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { WeekGrid } from "@/components/week-grid"
import { addDays, formatDay } from "@/lib/dates"
import { loadMaxRepeats } from "@/lib/db/queries/household"
import { findActiveWeekId, loadWeekState } from "@/lib/db/queries/week"
import { nextOwnerRoute, requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Menú de la semana · CeroSobra" }

const BUILD_STEPS = [
  { label: "Menú", href: "/week/menu" },
  { label: "Lista de compras", href: "/week/list" },
  { label: "Carrito en Jumbo", href: "/week/cart" },
]

const MESSAGES = {
  ready: "Tu menú está listo. Revísalo y cambia lo que no te guste.",
  invalid:
    "No pudimos armar un menú que cumpla todas tus reglas. Vuelve a intentarlo; si sigue fallando, revisa las restricciones o el tiempo para cocinar.",
  unavailable: "No pudimos conectarnos para armar el menú. Revisa tu conexión y vuelve a intentarlo.",
}

export default async function Page() {
  const { householdId } = await requireOwner()
  const weekId = await findActiveWeekId(householdId)
  if (!weekId) redirect(await nextOwnerRoute(householdId))

  const [{ week, meals }, maxRepeats] = await Promise.all([loadWeekState(weekId), loadMaxRepeats(householdId)])
  const missing = meals.filter((m) => m.state === "planned" && !m.dish)
  const problem = missing.some((m) => m.buildError === "unavailable")
    ? MESSAGES.unavailable
    : missing.length > 0
      ? MESSAGES.invalid
      : null

  return (
    <main className="flex flex-col gap-8">
      <StepsIndicator steps={BUILD_STEPS} current={0} />

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-display">Menú de la semana</h1>
          <p className="text-base text-muted-foreground">
            {formatDay(week.start)} – {formatDay(addDays(week.start, 6))} · {meals.length}{" "}
            {meals.length === 1 ? "comida en casa" : "comidas en casa"}
          </p>
        </div>
        {/* The shopping list arrives with APP-03. */}
        <Button disabled className="w-full md:w-fit">
          Ver lista de compras
        </Button>
      </div>

      {problem ? (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertDescription className="flex flex-col gap-3">
            <span>{problem}</span>
            <RebuildMenuButton weekId={week.id} />
          </AlertDescription>
        </Alert>
      ) : (
        <p role="status" className="text-body-lg text-secondary-foreground">
          {MESSAGES.ready}
        </p>
      )}

      <WeekGrid start={week.start} meals={meals} createdAt={week.createdAt} canChangeDish={false} />

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 stroke-[1.75]" aria-hidden />
        &quot;Mismo plato&quot;: se repite como máximo {maxRepeats} {maxRepeats === 1 ? "vez" : "veces"} en la semana.
        Cada cambio recalcula la lista y los destinos.
      </p>
    </main>
  )
}
