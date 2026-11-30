"use client"

import { Minus, Plus } from "lucide-react"
import { useRef, useState } from "react"

import { setGuests } from "@/app/week/actions"
import { Button } from "@/components/ui/button"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { MAX_GUESTS } from "@/lib/week-builder"

/**
 * Guests of one meal, changed one at a time during the week. Every click counts, even
 * quick ones: the number changes at once and the saves run one after the other, so the
 * last one stored is the last one shown. `label` names the meal for screen readers.
 */
export function GuestsStepper({ mealId, guests, label }: { mealId: string; guests: number; label: string }) {
  const [value, setValue] = useState(guests)
  const [error, setError] = useState<string | null>(null)
  const current = useRef(guests)
  const queue = useRef<Promise<void>>(Promise.resolve())

  function change(delta: number) {
    const next = Math.min(MAX_GUESTS, Math.max(0, current.current + delta))
    if (next === current.current) return
    current.current = next
    setValue(next)
    queue.current = queue.current.then(async () => {
      try {
        const result = await setGuests(mealId, next)
        setError(result?.error ?? null)
      } catch {
        setError(PEOPLE_MESSAGES.unexpected)
      }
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
          onClick={() => change(-1)}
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
          onClick={() => change(1)}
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
