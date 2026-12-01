import { CalendarDays, CalendarSync, Flag, House, ListChecks, Lock, ShoppingCart, User } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { allows, type ViewContext } from "@/components/views/context"
import { type MealAccess, mealDetails, WeekDayGroup, WeekMealRow } from "@/components/week-meal-row"
import { getEntry } from "@/lib/catalog"
import { addDays, formatDay, formatDayLong, isMealPast, todayInChile } from "@/lib/dates"
import { loadShoppingList } from "@/lib/db/queries/purchases"
import { formatAmount } from "@/lib/format"
import { MEAL_LABELS } from "@/lib/labels"
import { normalizeDishName } from "@/lib/menu-validate"
import { leftoversAfterWeek, pantryLeftovers } from "@/lib/pantry"
import { disabledActions, notAllowedMessage } from "@/lib/permissions"
import { toSharedMeals } from "@/lib/shared-view"

function Panel({ icon: Icon, title, children }: { icon: typeof House; title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
      <h2 className="flex items-center gap-2 text-title">
        <Icon className="size-6 stroke-[1.75]" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  )
}

function ateOutMessage(meal: { date: string; meal: "lunch" | "dinner"; dish: unknown; attendees: { alias: string; ateOut: boolean }[] }) {
  const out = meal.attendees.filter((a) => a.ateOut).map((a) => a.alias)
  if (!meal.dish) {
    return `Listo. Nadie come en casa el ${formatDayLong(meal.date)}, ${MEAL_LABELS[meal.meal]}: su plato salió de la lista.`
  }
  if (out.length === 0) return null
  const who = out.length === 1 ? out[0] : `${out.slice(0, -1).join(", ")} y ${out.at(-1)}`
  return `Listo. ${who} ${out.length === 1 ? "comió" : "comieron"} afuera: el plato se cocina igual para el resto.`
}

type Confirmations = { ateOut?: string | string[]; moved?: string | string[]; changed?: string | string[] }

/** Mi semana (wireframe 2), and the same screen through a shared link (wireframe 9). */
export async function WeekView({ ctx, search }: { ctx: ViewContext; search: Confirmations }) {
  const { ateOut, moved, changed } = search
  const { base, viewer } = ctx
  const access: MealAccess = {
    base,
    canMarkAteOut: allows(ctx, "mark_ate_out"),
    canChangeDish: allows(ctx, "change_dish"),
    canEditGuests: allows(ctx, "manage_household"),
  }

  const now = new Date()
  const today = todayInChile(now)
  const { state, purchases, pantry } = await loadShoppingList(ctx.weekId, now)
  const { week } = state
  // The screen gets only alias, id and the mark of who eats (rule 8).
  const meals = toSharedMeals(state.meals)
  const coveredIds = new Set(purchases.flatMap((p) => p.mealIds))

  const remaining = meals.filter((m) => !isMealPast(m, now) && m.state !== "moved")
  const planned = remaining.filter((m) => m.state === "planned")
  const next = planned.find((m) => m.dish && m.attendees.some((a) => !a.ateOut))
  const pendingHere = meals.filter((m) => m.state === "pending")
  const carried = planned.filter((m) => m.carriedFromMealId && m.dish)

  const counts = new Map<string, number>()
  for (const m of meals) {
    if (m.dish && m.state !== "moved") {
      const name = normalizeDishName(m.dish.name)
      counts.set(name, (counts.get(name) ?? 0) + 1)
    }
  }
  const repeated = (name: string) => (counts.get(normalizeDishName(name)) ?? 0) > 1

  const leftovers = pantryLeftovers(leftoversAfterWeek(pantry, state.meals, now, (id) => coveredIds.has(id)))
    .map(({ code, qty }) => ({ entry: getEntry(code)!, qty }))
    .sort((a, b) => a.entry.ingredient.localeCompare(b.entry.ingredient, "es"))
  const last = purchases[0]
  const ateOutMeal = typeof ateOut === "string" ? meals.find((m) => m.id === ateOut) : undefined
  const movedMeal = typeof moved === "string" ? meals.find((m) => m.id === moved) : undefined
  const changedMeal = typeof changed === "string" ? meals.find((m) => m.id === changed) : undefined
  const confirmation = ateOutMeal
    ? ateOutMessage(ateOutMeal)
    : movedMeal?.dish
      ? `${movedMeal.dish.name} quedó para el ${formatDayLong(movedMeal.date)}, ${MEAL_LABELS[movedMeal.meal]}.`
      : changedMeal?.dish
        ? `Cambiaste a ${changedMeal.dish.name}: la lista se recalculó.`
        : null
  const disabled = viewer.kind === "link" ? disabledActions(viewer.permissions) : []

  return (
    <main className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-display">Mi semana</h1>
          <p className="flex items-center gap-2 text-base text-muted-foreground">
            <CalendarDays className="size-5 stroke-[1.75]" aria-hidden />
            {formatDay(week.start)} – {formatDay(addDays(week.start, 6))} · quedan {planned.length}{" "}
            {planned.length === 1 ? "comida" : "comidas"}
          </p>
        </div>
        {allows(ctx, "manage_household") && (
          <Link href="/week/new" className={buttonVariants({ variant: "outline", className: "w-full md:w-fit" })}>
            <CalendarSync aria-hidden />
            Armar semana siguiente
          </Link>
        )}
      </div>

      {confirmation && (
        <p role="status" className="text-body-lg text-secondary-foreground">
          {confirmation}
        </p>
      )}

      <p className="max-w-[65ch] text-base">
        Abre Mi semana antes de cocinar: te dice qué toca hoy y qué ingredientes usa. Si alguien come afuera, márcalo
        aquí y el plato no se pierde.
      </p>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="flex flex-col gap-6">
          {next?.dish && (
            <article className="flex flex-col gap-3 rounded-lg border-2 border-primary bg-card p-4 md:p-6">
              <p className="w-fit rounded-sm bg-secondary px-2 py-0.5 text-sm font-bold text-secondary-foreground">
                {next.date === today ? "Hoy" : "Próxima comida"} · {formatDayLong(next.date)} · {MEAL_LABELS[next.meal]}
              </p>
              <h2 className="text-display break-words text-pretty">{next.dish.name}</h2>
              <p className="flex flex-wrap items-center gap-x-2 text-base text-muted-foreground">
                <User className="size-5 stroke-[1.75]" aria-hidden />
                {mealDetails(next)}
              </p>
              <p className="text-base">
                Usa:{" "}
                {next.dish.ingredients
                  .map((i) => getEntry(i.code))
                  .filter((e) => e && !e.staple)
                  .map((e) => e!.ingredient.toLowerCase())
                  .join(", ")}
                .{coveredIds.has(next.id) && " Todo ya está en casa."}
              </p>
              {(access.canMarkAteOut || access.canChangeDish) && (
                <div className="flex flex-wrap gap-3">
                  {access.canMarkAteOut && (
                    <Link href={`${base}/meals/${next.id}/ate-out`} className={buttonVariants()}>
                      Comí afuera
                    </Link>
                  )}
                  {access.canChangeDish && (
                    <Link
                      href={`${base}/meals/${next.id}/change`}
                      className={buttonVariants({ variant: access.canMarkAteOut ? "outline" : "default" })}
                    >
                      Cambiar plato
                    </Link>
                  )}
                </div>
              )}
            </article>
          )}

          {pendingHere.map((m) => (
            <div
              key={m.id}
              role="status"
              className="flex flex-col gap-2 rounded-lg border border-dashed border-input bg-muted p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="flex items-start gap-2 text-base">
                <Flag className="mt-0.5 size-5 shrink-0 stroke-[1.75]" aria-hidden />
                <span>
                  <strong>{m.dish?.name}</strong> quedó pendiente y sus ingredientes ya están en casa. Córrelo a otra
                  comida o pasará primero a la semana siguiente.
                </span>
              </p>
              {access.canMarkAteOut && (
                <Link
                  href={`${base}/meals/${m.id}/move`}
                  className={buttonVariants({ variant: "outline", className: "w-full sm:w-fit" })}
                >
                  Correr plato
                </Link>
              )}
            </div>
          ))}

          {carried.map((m) => (
            <p
              key={m.id}
              role="status"
              className="flex items-start gap-2 rounded-lg border border-dashed border-input bg-muted p-4 text-base"
            >
              <Flag className="mt-0.5 size-5 shrink-0 stroke-[1.75]" aria-hidden />
              <span>
                <strong>{m.dish?.name}</strong> quedó pendiente la semana pasada. Sus ingredientes ya están en casa y lo
                tienes el {formatDayLong(m.date)} {m.meal === "lunch" ? "en el almuerzo" : "en la cena"}.
              </span>
            </p>
          ))}

          <section className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4 md:p-6">
            <h2 className="flex items-center gap-2 text-title">
              <CalendarDays className="size-6 stroke-[1.75]" aria-hidden />
              Lo que queda de la semana
            </h2>
            {remaining.length === 0 ? (
              <p className="text-base text-muted-foreground">
                Ya pasaron todas las comidas de esta semana. Arma la semana siguiente para seguir.
              </p>
            ) : (
              <ul className="flex flex-col">
                {[...new Set(remaining.map((m) => m.date))].map((date) => (
                  <WeekDayGroup key={date} date={date} today={date === today}>
                    {remaining
                      .filter((m) => m.date === date)
                      .map((m) => (
                        <WeekMealRow
                          key={m.id}
                          meal={m}
                          repeated={m.dish ? repeated(m.dish.name) : false}
                          access={access}
                        />
                      ))}
                  </WeekDayGroup>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-6">
          <Panel icon={ShoppingCart} title="Compra de la semana">
            {last ? (
              <p className="text-base">
                Carrito armado el {formatDay(todayInChile(last.createdAt))} · {last.items.length}{" "}
                {last.items.length === 1 ? "producto" : "productos"}.
                <span className="mt-1 block text-sm text-muted-foreground">
                  Si cambias un plato, el carrito nuevo trae solo lo que falta.
                </span>
              </p>
            ) : (
              <p className="text-base">Todavía no armas el carrito de esta semana.</p>
            )}
            <div className="flex flex-col items-start">
              <Link href={`${base}/list`} className={buttonVariants({ variant: "link", className: "px-0" })}>
                <ListChecks aria-hidden />
                Ver lista de compras
              </Link>
              {last && (
                <Link href={`${base}/cart`} className={buttonVariants({ variant: "link", className: "px-0" })}>
                  <ShoppingCart aria-hidden />
                  Ver lo que enviaste a Jumbo
                </Link>
              )}
            </div>
          </Panel>

          <Panel icon={House} title="En casa">
            {leftovers.length > 0 ? (
              <>
                <p className="text-base">
                  Sobra de envases:{" "}
                  {leftovers.map((l) => `${l.entry.ingredient.toLowerCase()} ~${formatAmount(l.qty, l.entry.unit)}`).join(", ")}
                  .
                </p>
                <p className="text-sm text-muted-foreground">La próxima semana el menú intentará usarlos.</p>
              </>
            ) : (
              <p className="text-base text-muted-foreground">
                Todavía no sobra nada de los envases. Cuando compres, aquí verás lo que queda para la próxima semana.
              </p>
            )}
          </Panel>

          {viewer.kind === "link" && disabled.length > 0 && (
            <p className="flex items-start gap-2 text-sm text-muted-foreground">
              <Lock className="mt-0.5 size-4 shrink-0 stroke-[1.75]" aria-hidden />
              {notAllowedMessage(disabled, viewer.ownerAlias)}
            </p>
          )}
        </aside>
      </div>
    </main>
  )
}
