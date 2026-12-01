"use client"

import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"

import { moveDish } from "@/app/week/meals/[mealId]/move/actions"
import { Button } from "@/components/ui/button"
import { FieldDescription, FieldError, FieldLegend, FieldSet } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { MOVE_MESSAGES } from "@/lib/reschedule"

export type MoveOption = { id: string; label: string; hint: string | null }

export const NEXT_WEEK = "next-week"

/** Wireframe 7, "¿A qué comida lo corres?". "A la semana siguiente" keeps the dish pending. */
export function MoveDishForm({
  weekId,
  version,
  pendingId,
  options,
  base = "/week",
  token,
}: {
  weekId: string
  version: number
  pendingId: string
  options: MoveOption[]
  /** Mi semana of this viewer: /week or /h/{token}. */
  base?: string
  token?: string
}) {
  const router = useRouter()
  const [choice, setChoice] = useState(options[0]?.id ?? NEXT_WEEK)
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function submit() {
    if (choice === NEXT_WEEK) {
      router.push(base)
      return
    }
    startTransition(async () => {
      try {
        const result = await moveDish(weekId, version, pendingId, choice, token)
        if (result?.error) {
          setError(result.error)
          if (result.error === MOVE_MESSAGES.stale) router.refresh()
        }
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <FieldSet data-invalid={error ? true : undefined}>
        <FieldLegend className="text-title">¿A qué comida lo corres?</FieldLegend>
        <RadioGroup value={choice} onValueChange={(v) => setChoice(String(v))} className="gap-3">
          {[...options, { id: NEXT_WEEK, label: "A la semana siguiente", hint: null }].map((o) => (
            <Label key={o.id} className="min-h-11 font-normal">
              <RadioGroupItem value={o.id} />
              <span>
                {o.label}
                {o.hint && <span className="text-muted-foreground"> ({o.hint})</span>}
              </span>
            </Label>
          ))}
        </RadioGroup>
        <FieldDescription>Solo aparecen las comidas donde cabe por tiempo para cocinar.</FieldDescription>
        {error && <FieldError>{error}</FieldError>}
      </FieldSet>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="w-full sm:w-fit" disabled={pending} onClick={submit}>
          Correr plato
        </Button>
        <Button variant="outline" className="w-full sm:w-fit" onClick={() => router.push(base)}>
          Decidir después
        </Button>
      </div>
    </div>
  )
}
