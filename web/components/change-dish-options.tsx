"use client"

import { Check, Clock, ShoppingCart, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"

import { changeDish, type ChangeChoice } from "@/app/week/meals/[mealId]/change/actions"
import { Button } from "@/components/ui/button"
import type { ChangeFrom } from "@/lib/change-dish"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { MOVE_MESSAGES } from "@/lib/reschedule"

export type OptionView = {
  id: string
  name: string
  minutes: number
  timesInMenu: number
  inHome: string[]
  toBuy: string[]
}

/** Wireframe 4: recipe-book cards and "Generar plato nuevo con IA". */
export function ChangeDishOptions({
  weekId,
  version,
  mealId,
  from,
  maxRepeats,
  options,
  recipeCount,
  token,
}: {
  weekId: string
  version: number
  mealId: string
  from: ChangeFrom
  maxRepeats: number
  options: OptionView[]
  recipeCount: number
  token?: string
}) {
  const router = useRouter()
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [, startTransition] = useTransition()

  function choose(key: string, choice: ChangeChoice) {
    setError(null)
    setBusy(key)
    startTransition(async () => {
      try {
        const result = await changeDish(weekId, version, mealId, choice, from, token)
        if (result?.error) {
          setError(result.error)
          if (result.error === MOVE_MESSAGES.stale) router.refresh()
        }
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      } finally {
        setBusy(null)
      }
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <p role="alert" className="rounded-lg bg-pendiente-soft p-4 text-base text-pendiente-foreground">
          {error}
        </p>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-title">
          Del recetario de tu hogar{" "}
          <span className="text-base font-normal text-muted-foreground">
            · {recipeCount} {recipeCount === 1 ? "plato" : "platos"}
          </span>
        </h2>
        {options.length === 0 ? (
          <p className="text-base text-muted-foreground">
            Ningún plato del recetario cumple las reglas de esta comida. Genera uno nuevo con IA.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {options.map((o) => (
              <li key={o.id} className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4">
                <h3 className="text-dish break-words text-pretty">{o.name}</h3>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="size-4 shrink-0 stroke-[1.75]" aria-hidden />
                  {o.minutes} min ·{" "}
                  {o.timesInMenu === 0
                    ? "no está en el menú"
                    : `ya está ${o.timesInMenu} ${o.timesInMenu === 1 ? "vez" : "veces"} en el menú (máx. ${maxRepeats})`}
                </p>
                {o.inHome.length > 0 && (
                  <p className="flex items-start gap-1 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 stroke-[2]" aria-hidden />
                    Aprovecha: {o.inHome.join(", ")}
                  </p>
                )}
                {o.toBuy.length > 0 && (
                  <p className="flex items-start gap-1 text-sm text-muted-foreground">
                    <ShoppingCart className="mt-0.5 size-4 shrink-0 stroke-[1.75]" aria-hidden />
                    Hay que comprar: {o.toBuy.join(", ")}
                  </p>
                )}
                <Button
                  variant="outline"
                  className="mt-auto w-fit"
                  disabled={busy !== null}
                  onClick={() => choose(o.id, { recipeId: o.id })}
                >
                  Usar este plato
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-3 rounded-lg border border-dashed border-input p-4 md:flex-row md:items-center md:justify-between md:p-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-title">¿Ninguno te convence?</h2>
          <p className="text-sm text-muted-foreground">
            La IA propone un plato nuevo con ingredientes del catálogo que cumpla las reglas de esta comida.
          </p>
          {busy === "ai" && (
            <p role="status" className="text-base text-secondary-foreground">
              Buscando un plato que cumpla las reglas de esta comida…
            </p>
          )}
        </div>
        <Button className="w-full md:w-fit" disabled={busy !== null} onClick={() => choose("ai", { generate: true })}>
          <Sparkles aria-hidden />
          Generar plato nuevo con IA
        </Button>
      </section>
    </div>
  )
}
