"use client"

import { Minus, Plus } from "lucide-react"
import { useOptimistic, useState, useTransition } from "react"

import { setGuests } from "@/app/week/actions"
import { Button } from "@/components/ui/button"
import { MAX_GUESTS } from "@/lib/week-builder"

/** Guests of one meal, changed one at a time during the week. `label` names the meal for screen readers. */
export function GuestsStepper({ mealId, guests, label }: { mealId: string; guests: number; label: string }) {
  const [value, setValue] = useOptimistic(guests)
  const [, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function change(next: number) {
    startTransition(async () => {
      setValue(next)
      const result = await setGuests(mealId, next)
      setError(result?.error ?? null)
    })
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2" role="group" aria-label={`Invitados del ${label}`}>
        <Button
          variant="outline"
          size="icon"
          aria-label={`Quitar un invitado del ${label}`}
          disabled={value <= 0}
          onClick={() => change(value - 1)}
        >
          <Minus aria-hidden />
        </Button>
        <span className="min-w-24 text-center text-sm tabular-nums" aria-live="polite">
          {value} {value === 1 ? "invitado" : "invitados"}
        </span>
        <Button
          variant="outline"
          size="icon"
          aria-label={`Sumar un invitado al ${label}`}
          disabled={value >= MAX_GUESTS}
          onClick={() => change(value + 1)}
        >
          <Plus aria-hidden />
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
