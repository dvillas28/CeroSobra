"use client"

import { Calculator, CircleAlert } from "lucide-react"
import { useState, useTransition } from "react"

import { saveBodyFactor } from "@/app/settings/people/[personId]/actions"
import { UnsavedChanges } from "@/components/unsaved-changes"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { MAX_MANUAL_FACTOR, MIN_MANUAL_FACTOR, PEOPLE_MESSAGES, portionWords } from "@/lib/people"
import { type Activity, type BodyData, bodyFactor, parseDecimal, type Sex, validateBodyData } from "@/lib/portion"

const SEX_LABELS: Record<Sex, string> = { female: "Mujer", male: "Hombre" }
const ACTIVITY_LABELS: Record<Activity, string> = {
  sedentary: "Sedentaria",
  light: "Ligera",
  moderate: "Moderada",
  high: "Alta",
}

export type BodyFields = { weight: string; height: string; age: string; sex: Sex | ""; activity: Activity | "" }

function toBody(f: BodyFields): Partial<BodyData> {
  const num = (text: string) => parseDecimal(text) ?? undefined
  return {
    weightKg: num(f.weight),
    heightCm: num(f.height),
    age: num(f.age),
    sex: f.sex || undefined,
    activity: f.activity || undefined,
  }
}

/**
 * Wireframe 1, "Calcular la porción con sus datos": the portion is computed here, in
 * the browser. Only with the consent box checked does the data go to the server;
 * without it, only the factor is sent.
 */
export function BodyDataForm({
  personId,
  alias,
  initial,
  initialConsent,
}: {
  personId: string
  alias: string
  initial: BodyFields
  initialConsent: boolean
}) {
  const [fields, setFields] = useState(initial)
  const [consent, setConsent] = useState(initialConsent)
  const [manualText, setManualText] = useState("")
  const [computed, setComputed] = useState<number | null>(() => {
    const body = toBody(initial)
    return validateBodyData(body) ? null : bodyFactor(body as BodyData)
  })
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const dirty = JSON.stringify(fields) !== JSON.stringify(initial) || consent !== initialConsent || manualText !== ""

  const set = (patch: Partial<BodyFields>) => {
    setFields((current) => ({ ...current, ...patch }))
    setComputed(null)
    setError(null)
  }

  /** Validates and computes; returns the factor or null with the message shown. */
  function calculate(): number | null {
    const body = toBody(fields)
    const invalid = validateBodyData(body)
    if (invalid) {
      setError(invalid)
      setComputed(null)
      return null
    }
    const factor = bodyFactor(body as BodyData)
    setComputed(factor)
    setError(null)
    return factor
  }

  function save() {
    const factor = calculate()
    if (factor === null) return
    const manual = manualText.trim() ? parseDecimal(manualText) : null
    if (manualText.trim() && (manual === null || manual < MIN_MANUAL_FACTOR || manual > MAX_MANUAL_FACTOR)) {
      setError(PEOPLE_MESSAGES.manualRange(alias))
      return
    }
    const adjusted = manual !== null
    // Without consent the body data stays in this browser: only the number goes out.
    const input = consent
      ? { factor: manual ?? factor, adjusted, consent: true, body: toBody(fields) as BodyData }
      : { factor: manual ?? factor, adjusted, consent: false }
    startTransition(async () => {
      try {
        const result = await saveBodyFactor(personId, input)
        if (result?.error) setError(result.error)
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
    })
  }

  return (
    <section className="flex flex-col gap-6 rounded-lg border border-border bg-card p-4 md:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field>
          <FieldLabel htmlFor="body-weight">Peso (kg)</FieldLabel>
          <Input
            id="body-weight"
            inputMode="decimal"
            autoComplete="off"
            value={fields.weight}
            onChange={(e) => set({ weight: e.target.value })}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="body-height">Altura (cm)</FieldLabel>
          <Input
            id="body-height"
            inputMode="decimal"
            autoComplete="off"
            value={fields.height}
            onChange={(e) => set({ height: e.target.value })}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="body-age">Edad</FieldLabel>
          <Input
            id="body-age"
            inputMode="numeric"
            autoComplete="off"
            value={fields.age}
            onChange={(e) => set({ age: e.target.value })}
          />
        </Field>
      </div>

      <FieldSet>
        <FieldLegend>Sexo</FieldLegend>
        <RadioGroup value={fields.sex} onValueChange={(v) => set({ sex: v as Sex })} className="flex flex-wrap gap-x-6 gap-y-3">
          {(Object.keys(SEX_LABELS) as Sex[]).map((s) => (
            <Label key={s} className="min-h-11 font-normal">
              <RadioGroupItem value={s} />
              {SEX_LABELS[s]}
            </Label>
          ))}
        </RadioGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Actividad física</FieldLegend>
        <RadioGroup
          value={fields.activity}
          onValueChange={(v) => set({ activity: v as Activity })}
          className="grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {(Object.keys(ACTIVITY_LABELS) as Activity[]).map((a) => (
            <Label key={a} className="min-h-11 font-normal">
              <RadioGroupItem value={a} />
              {ACTIVITY_LABELS[a]}
            </Label>
          ))}
        </RadioGroup>
      </FieldSet>

      <Button variant="outline" className="w-full sm:w-fit" onClick={calculate}>
        <Calculator aria-hidden />
        Calcular porción
      </Button>

      {computed !== null && (
        <div className="flex flex-col gap-4">
          <p className="rounded-lg bg-muted px-4 py-3 text-base" aria-live="polite">
            Según sus datos, su porción es <strong>{portionWords(computed)}</strong>. Puedes ajustarla a mano.
          </p>
          <Field>
            <FieldLabel htmlFor="body-manual">Porción a mano (ej.: 1,3)</FieldLabel>
            <Input
              id="body-manual"
              inputMode="decimal"
              className="max-w-40"
              value={manualText}
              onChange={(e) => {
                setManualText(e.target.value)
                setError(null)
              }}
            />
            <FieldDescription>Déjalo vacío para usar la porción según sus datos.</FieldDescription>
          </Field>
        </div>
      )}

      <Field orientation="horizontal">
        <Checkbox id="body-consent" checked={consent} onCheckedChange={(on) => setConsent(on === true)} />
        <div className="flex flex-col gap-1">
          <FieldLabel htmlFor="body-consent" className="font-normal">
            Acepto guardar estos datos en la cuenta, a nombre del hogar
          </FieldLabel>
          <FieldDescription>
            Sin tu consentimiento, el cálculo se hace en este navegador y solo se guarda la porción. Nadie que entre
            con un enlace compartido ve estos datos.
          </FieldDescription>
        </div>
      </Field>

      {error && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <UnsavedChanges dirty={dirty && !pending} saveLabel="Guardar porción" />

      <Button className="w-full sm:w-fit" disabled={pending} onClick={save}>
        Guardar porción
      </Button>
    </section>
  )
}
