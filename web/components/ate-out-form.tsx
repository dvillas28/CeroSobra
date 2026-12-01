"use client"

import { Check } from "lucide-react"
import { useState, useTransition } from "react"

import { markAteOut } from "@/app/week/meals/[mealId]/ate-out/actions"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { FieldDescription, FieldError, FieldLegend, FieldSet } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { validateAteOut } from "@/lib/ate-out"
import { PEOPLE_MESSAGES } from "@/lib/people"
import type { SharedAttendee } from "@/lib/shared-view"

/** Wireframe 7: who ate out, with the current marks already checked. */
export function AteOutForm({
  mealId,
  attendees,
  token,
}: {
  mealId: string
  /** Only alias, id and the mark reach the browser (rule 8). */
  attendees: SharedAttendee[]
  token?: string
}) {
  const [selected, setSelected] = useState(() => new Set(attendees.filter((a) => a.ateOut).map((a) => a.personId)))
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function toggle(personId: string, on: boolean) {
    const next = new Set(selected)
    if (on) next.add(personId)
    else next.delete(personId)
    setSelected(next)
    setError(null)
  }

  function submit() {
    const personIds = [...selected]
    const invalid = validateAteOut(personIds)
    if (invalid) {
      setError(invalid)
      return
    }
    startTransition(async () => {
      try {
        const result = await markAteOut(mealId, personIds, token)
        if (result?.error) setError(result.error)
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <FieldSet data-invalid={error ? true : undefined}>
        <FieldLegend className="text-title">¿Quiénes comieron afuera?</FieldLegend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {attendees.map((a) => (
            <Label key={a.personId} className="min-h-11 font-normal">
              <Checkbox checked={selected.has(a.personId)} onCheckedChange={(on) => toggle(a.personId, on === true)} />
              {a.alias}
            </Label>
          ))}
        </div>
        <FieldDescription>
          Si marcas a todos, el plato queda pendiente y sus ingredientes se guardan para otra comida. Si marcas solo a
          algunos, el plato se cocina igual.
        </FieldDescription>
        {error && <FieldError>{error}</FieldError>}
      </FieldSet>
      <Button className="w-full sm:w-fit" disabled={pending} onClick={submit}>
        <Check aria-hidden />
        Marcar comí afuera
      </Button>
    </div>
  )
}
