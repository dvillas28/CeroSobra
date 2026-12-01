"use client"

import { CircleAlert, Link2, Lock } from "lucide-react"
import { useState, useTransition } from "react"

import { createShareLink } from "@/app/settings/links/actions"
import { UnsavedChanges } from "@/components/unsaved-changes"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { DEFAULT_PERMISSIONS, type LinkPermissions } from "@/lib/permissions"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { DEFAULT_LINK_DAYS, LINK_DAY_OPTIONS, LINK_MESSAGES, MAX_LABEL_LENGTH, validateLinkInput } from "@/lib/share-token"

const PERMISSIONS: { key: keyof LinkPermissions; label: string }[] = [
  { key: "canMarkAteOut", label: 'Marcar "Comí afuera"' },
  { key: "canMarkHave", label: 'Marcar "Ya lo tengo"' },
  { key: "canChangeDish", label: "Cambiar un plato" },
  { key: "canBuildCart", label: "Armar el carrito en Jumbo" },
]

/** Wireframe 8, "Crear enlace": who it is for, what it can do and how long it lasts. */
export function ShareLinkForm() {
  const [label, setLabel] = useState("")
  const [permissions, setPermissions] = useState<LinkPermissions>(DEFAULT_PERMISSIONS)
  const [days, setDays] = useState<number>(DEFAULT_LINK_DAYS)
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const dirty =
    label.trim() !== "" ||
    days !== DEFAULT_LINK_DAYS ||
    JSON.stringify(permissions) !== JSON.stringify(DEFAULT_PERMISSIONS)

  function submit() {
    const invalid = validateLinkInput({ label, days })
    if (invalid) {
      setError(invalid)
      return
    }
    startTransition(async () => {
      try {
        const result = await createShareLink({ label, days, permissions })
        if (result?.error) setError(result.error)
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
    })
  }

  const labelError = error === LINK_MESSAGES.label ? error : null
  const daysError = error === LINK_MESSAGES.days ? error : null
  const otherError = error && !labelError && !daysError ? error : null

  return (
    <section className="flex flex-col gap-6 rounded-lg border border-border bg-card p-4 md:p-6">
      <h2 className="flex items-center gap-2 text-title">
        <Link2 className="size-6 stroke-[1.75]" aria-hidden />
        Crear enlace
      </h2>

      <Field data-invalid={labelError ? true : undefined}>
        <FieldLabel htmlFor="link-label">¿Para quién es? (solo lo ves tú)</FieldLabel>
        <Input
          id="link-label"
          value={label}
          maxLength={MAX_LABEL_LENGTH}
          placeholder="Ej.: Seba y Flo"
          autoComplete="off"
          aria-invalid={labelError ? true : undefined}
          onChange={(e) => {
            setLabel(e.target.value)
            setError(null)
          }}
        />
        {labelError && <FieldError>{labelError}</FieldError>}
      </Field>

      <FieldSet>
        <FieldLegend>Qué puede hacer quien lo abra</FieldLegend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Label className="min-h-11 font-normal text-muted-foreground">
            <Checkbox checked disabled />
            Ver el menú y la lista (siempre)
          </Label>
          {PERMISSIONS.map(({ key, label: text }) => (
            <Label key={key} className="min-h-11 font-normal">
              <Checkbox
                checked={permissions[key]}
                onCheckedChange={(on) => setPermissions({ ...permissions, [key]: on === true })}
              />
              {text}
            </Label>
          ))}
        </div>
      </FieldSet>

      <FieldSet data-invalid={daysError ? true : undefined}>
        <FieldLegend>Dura</FieldLegend>
        <RadioGroup
          value={String(days)}
          onValueChange={(v) => {
            setDays(Number(v))
            setError(null)
          }}
          className="flex flex-wrap gap-x-6 gap-y-3"
        >
          {LINK_DAY_OPTIONS.map((d) => (
            <Label key={d} className="min-h-11 font-normal">
              <RadioGroupItem value={String(d)} />
              {d} {d === 1 ? "día" : "días"}
            </Label>
          ))}
        </RadioGroup>
        {daysError && <FieldError>{daysError}</FieldError>}
      </FieldSet>

      <Alert>
        <Lock aria-hidden />
        <AlertDescription>
          Ningún enlace muestra los datos del cuerpo ni permite editar personas, rutina o tu cuenta.
        </AlertDescription>
      </Alert>

      {otherError && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertDescription>{otherError}</AlertDescription>
        </Alert>
      )}

      <UnsavedChanges dirty={dirty && !pending} saveLabel="Crear enlace" />

      <Button className="w-full sm:w-fit" disabled={pending} onClick={submit}>
        <Link2 aria-hidden />
        Crear enlace
      </Button>
    </section>
  )
}
