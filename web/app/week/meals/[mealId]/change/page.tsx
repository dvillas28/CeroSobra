import { ArrowLeft, Clock, Info, User } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ChangeDishOptions } from "@/components/change-dish-options"
import { buttonVariants } from "@/components/ui/button"
import { getEntry } from "@/lib/catalog"
import { type ChangeFrom, returnPath } from "@/lib/change-dish"
import { formatDayLong, isMealPast } from "@/lib/dates"
import { loadMaxRepeats } from "@/lib/db/queries/household"
import { loadPantry, loadPurchases } from "@/lib/db/queries/purchases"
import { loadRecipes } from "@/lib/db/queries/recipes"
import { loadOwnedMeal } from "@/lib/db/queries/week"
import { ALLERGY_LABELS, COOK_TIME_LABELS, DIET_LABELS, MEAL_LABELS } from "@/lib/labels"
import { leftoversAfterWeek } from "@/lib/pantry"
import { recipeOptions } from "@/lib/recipe-options"
import { COOK_TIME_MINUTES } from "@/lib/restrictions"
import { requireOwner } from "@/lib/session"
import type { Attendee } from "@/lib/types"

export const metadata: Metadata = { title: "Cambiar plato · CeroSobra" }

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** "sin lactosa (Cami)", "vegetariano (Seba)", "sin champiñones (Flo)". */
function personRules(a: Attendee): string[] {
  const diets = a.restrictions.flatMap((r) =>
    r in DIET_LABELS ? [DIET_LABELS[r as keyof typeof DIET_LABELS].toLowerCase()] : [],
  )
  const allergies = a.restrictions.flatMap((r) =>
    r in ALLERGY_LABELS ? [`sin ${ALLERGY_LABELS[r as keyof typeof ALLERGY_LABELS].toLowerCase()}`] : [],
  )
  const foods = a.excludedCodes.map((c) => `sin ${(getEntry(c)?.ingredient ?? c).toLowerCase()}`)
  return [...diets, ...allergies, ...foods].map((rule) => `${rule} (${a.alias})`)
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-1 rounded-sm border border-input px-2 py-0.5 text-sm">{children}</li>
  )
}

export default async function Page(props: PageProps<"/week/meals/[mealId]/change">) {
  const { mealId } = await props.params
  const { from: fromParam } = await props.searchParams
  const from: ChangeFrom = fromParam === "menu" ? "menu" : "week"
  const { householdId } = await requireOwner()
  const owned = await loadOwnedMeal(householdId, mealId)
  const now = new Date()
  if (!owned || owned.meal.state !== "planned" || isMealPast(owned.meal, now)) notFound()
  const { meal, state } = owned
  const eaters = meal.attendees.filter((a) => !a.ateOut)
  if (eaters.length === 0 && meal.guests === 0) notFound()

  const others = state.meals.filter((m) => m.id !== meal.id)
  const [maxRepeats, pantry, purchases, recipes] = await Promise.all([
    loadMaxRepeats(householdId),
    loadPantry(householdId, now),
    loadPurchases(state.week.id),
    loadRecipes(householdId),
  ])
  const coveredIds = new Set(purchases.flatMap((p) => p.mealIds))
  const left = leftoversAfterWeek(pantry, others, now, (id) => coveredIds.has(id))
  const words = (codes: string[]) => codes.map((c) => (getEntry(c)?.ingredient ?? c).toLowerCase())
  const options = recipeOptions(meal, recipes, others, left, maxRepeats).map((o) => ({
    id: o.recipe.id,
    name: o.recipe.name,
    minutes: o.recipe.minutes,
    timesInMenu: o.timesInMenu,
    inHome: words(o.inHome),
    toBuy: words(o.toBuy),
  }))
  const limit = COOK_TIME_MINUTES[meal.cookTime]
  const back = returnPath(from)

  return (
    <main className="flex flex-col gap-6">
      <Link href={back} className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
        <ArrowLeft aria-hidden />
        Volver
      </Link>
      <div className="flex flex-col gap-2">
        <h1 className="text-display">Cambiar plato</h1>
        <p className="text-base text-muted-foreground">
          {capitalize(formatDayLong(meal.date))}, {MEAL_LABELS[meal.meal]}
          {meal.dish && (
            <>
              {" "}
              · hoy está: <strong className="text-foreground">{meal.dish.name}</strong>
            </>
          )}
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Reglas de esta comida">
          <Chip>
            <Clock className="size-4 stroke-[1.75]" aria-hidden />
            {COOK_TIME_LABELS[meal.cookTime]}
            {limit !== null && ` · hasta ${limit} min`}
          </Chip>
          <Chip>
            <User className="size-4 stroke-[1.75]" aria-hidden />
            comen {[...eaters.map((a) => a.alias), ...(meal.guests > 0 ? [`${meal.guests} ${meal.guests === 1 ? "invitado" : "invitados"}`] : [])].join(", ")}
          </Chip>
          {eaters.flatMap(personRules).map((rule) => (
            <Chip key={rule}>{rule}</Chip>
          ))}
        </ul>
      </div>

      <ChangeDishOptions
        weekId={state.week.id}
        version={state.week.version}
        mealId={meal.id}
        from={from}
        maxRepeats={maxRepeats}
        options={options}
        recipeCount={recipes.length}
      />

      <p className="flex items-start gap-2 rounded-lg bg-muted p-4 text-base">
        <Info className="mt-1 size-4 shrink-0 stroke-[1.75]" aria-hidden />
        {purchases.length > 0
          ? "Al cambiar el plato se recalcula la lista. Como ya compraste esta semana, el carrito nuevo traerá solo lo que falta."
          : "Al cambiar el plato se recalcula la lista."}
      </p>
    </main>
  )
}
