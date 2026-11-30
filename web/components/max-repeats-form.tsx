"use client"

import { useState, useTransition } from "react"

import { saveMaxRepeats } from "@/app/settings/actions"
import { UnsavedNotice } from "@/components/unsaved-notice"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useUnsavedChanges } from "@/hooks/use-unsaved-changes"
import { PEOPLE_MESSAGES } from "@/lib/people"

export function MaxRepeatsForm({ initial }: { initial: number }) {
  const [text, setText] = useState(String(initial))
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const dirty = text !== String(initial)
  useUnsavedChanges(dirty && !pending)

  function save() {
    startTransition(async () => {
      try {
        const result = await saveMaxRepeats(Number(text))
        setError(result?.error ?? null)
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <Field data-invalid={error ? true : undefined}>
        <FieldLabel htmlFor="max-repeats">Máximo de veces que se repite un plato en la semana</FieldLabel>
        <Input
          id="max-repeats"
          type="number"
          inputMode="numeric"
          min={1}
          max={7}
          value={text}
          className="max-w-24"
          onChange={(e) => setText(e.target.value)}
        />
        <FieldDescription>Se usa al armar el menú y al cambiar un plato.</FieldDescription>
        {error && <FieldError>{error}</FieldError>}
      </Field>
      {dirty && <UnsavedNotice saveLabel="Guardar máximo de repeticiones" />}
      <Button className="w-full sm:w-fit" disabled={pending} onClick={save}>
        Guardar máximo de repeticiones
      </Button>
    </div>
  )
}
