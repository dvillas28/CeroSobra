"use client"

import { Calculator, Search, User, X } from "lucide-react"
import Link from "next/link"
import { useId, useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { catalog, getEntry } from "@/lib/catalog"
import { AGE_BAND_LABELS, ALLERGY_LABELS, APPETITE_LABELS, DIET_LABELS } from "@/lib/labels"
import { MAX_MANUAL_FACTOR, MIN_MANUAL_FACTOR, type PersonInput, portionWords, resolveFactor } from "@/lib/people"
import { parseDecimal } from "@/lib/portion"
import { normalizeText } from "@/lib/text"
import type { AgeBand, Appetite, Restriction } from "@/lib/types"

/** A person being edited: the manual portion is kept as typed ("1,3"). */
export type PersonDraft = PersonInput & { key: string; manualText: string }

type Props = {
  draft: PersonDraft
  /** Messages for the fields that have a problem. */
  errors: { alias?: string; manual?: string }
  onChange: (draft: PersonDraft) => void
  onRemove: () => void
  /** "Calcular la porción con sus datos (opcional)", for a saved person in Ajustes del hogar. */
  bodyDataHref?: string
}

const MAX_RESULTS = 6

export function PersonForm({ draft, errors, onChange, onRemove, bodyDataHref }: Props) {
  const id = useId()
  const [query, setQuery] = useState("")
  const [confirmRemove, setConfirmRemove] = useState(false)
  const name = draft.alias.trim() || "esta persona"
  const manual = parseDecimal(draft.manualText)
  const shownFactor =
    manual !== null && manual >= MIN_MANUAL_FACTOR && manual <= MAX_MANUAL_FACTOR
      ? manual
      : resolveFactor({ ...draft, manualFactor: undefined }).factor

  const set = (patch: Partial<PersonDraft>) => onChange({ ...draft, ...patch })
  const toggleRestriction = (r: Restriction, on: boolean) =>
    set({ restrictions: on ? [...draft.restrictions, r] : draft.restrictions.filter((x) => x !== r) })

  const q = normalizeText(query)
  const results = q
    ? catalog
        .filter((e) => !draft.excludedCodes.includes(e.code) && normalizeText(e.ingredient).includes(q))
        .slice(0, MAX_RESULTS)
    : []

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-6 rounded-lg border border-border bg-card p-4 md:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id={`${id}-title`} className="flex items-center gap-2 text-title">
          <User className="size-5 shrink-0 stroke-[1.75]" aria-hidden />
          {draft.alias.trim() || "Nueva persona"}
        </h2>
        {!confirmRemove && (
          <Button variant="destructive" size="sm" onClick={() => setConfirmRemove(true)}>
            Quitar persona
          </Button>
        )}
      </div>

      {confirmRemove && (
        <div className="flex flex-col gap-3 rounded-lg bg-pendiente-soft p-4 text-pendiente-foreground">
          <p className="text-base">¿Quitas a {name} de tu casa? También sale de la rutina.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="destructive" onClick={onRemove}>
              Quitar persona
            </Button>
            <Button variant="outline" onClick={() => setConfirmRemove(false)}>
              Mantener a {name}
            </Button>
          </div>
        </div>
      )}

      <Field data-invalid={errors.alias ? true : undefined}>
        <FieldLabel htmlFor={`${id}-alias`}>Alias</FieldLabel>
        <Input
          id={`${id}-alias`}
          value={draft.alias}
          placeholder="ej.: Cami, Papá, Flo"
          autoComplete="off"
          aria-invalid={errors.alias ? true : undefined}
          onChange={(e) => set({ alias: e.target.value })}
        />
        {errors.alias && <FieldError>{errors.alias}</FieldError>}
      </Field>

      <FieldSet>
        <FieldLegend>Tramo de edad</FieldLegend>
        <RadioGroup
          value={draft.ageBand}
          // A body-data portion no longer applies once the band or appetite changes.
          onValueChange={(v) => set({ ageBand: v as AgeBand, bodyFactor: undefined })}
          className="grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {(Object.keys(AGE_BAND_LABELS) as AgeBand[]).map((band) => (
            <Label key={band} className="min-h-11 font-normal">
              <RadioGroupItem value={band} />
              {AGE_BAND_LABELS[band]}
            </Label>
          ))}
        </RadioGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>¿Cuánto come?</FieldLegend>
        <RadioGroup
          value={draft.appetite}
          onValueChange={(v) => set({ appetite: v as Appetite, bodyFactor: undefined })}
          className="grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {(Object.keys(APPETITE_LABELS) as Appetite[]).map((a) => (
            <Label key={a} className="min-h-11 font-normal">
              <RadioGroupItem value={a} />
              {APPETITE_LABELS[a]}
            </Label>
          ))}
        </RadioGroup>
        <p className="rounded-lg bg-muted px-4 py-3 text-base" aria-live="polite">
          Su porción es <strong>{portionWords(shownFactor)}</strong>
          {draft.bodyFactor !== undefined && manual === null && " según sus datos"}. Puedes ajustarla a mano.
        </p>
        {bodyDataHref && (
          <Link href={bodyDataHref} className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
            <Calculator aria-hidden />
            Calcular la porción con sus datos (opcional)
          </Link>
        )}
        <Field data-invalid={errors.manual ? true : undefined}>
          <FieldLabel htmlFor={`${id}-manual`}>Porción a mano (ej.: 1,3)</FieldLabel>
          <Input
            id={`${id}-manual`}
            inputMode="decimal"
            value={draft.manualText}
            className="max-w-40"
            aria-describedby={`${id}-manual-help`}
            aria-invalid={errors.manual ? true : undefined}
            onChange={(e) => set({ manualText: e.target.value })}
          />
          {errors.manual && <FieldError>{errors.manual}</FieldError>}
          <FieldDescription id={`${id}-manual-help`}>
            Déjalo vacío para usar la porción según cuánto come.
          </FieldDescription>
        </Field>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Restricciones</FieldLegend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(Object.keys(DIET_LABELS) as (keyof typeof DIET_LABELS)[]).map((r) => (
            <Label key={r} className="min-h-11 font-normal">
              <Checkbox
                checked={draft.restrictions.includes(r)}
                onCheckedChange={(on) => toggleRestriction(r, on)}
              />
              {DIET_LABELS[r]}
            </Label>
          ))}
        </div>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Alergias</FieldLegend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(Object.keys(ALLERGY_LABELS) as (keyof typeof ALLERGY_LABELS)[]).map((r) => (
            <Label key={r} className="min-h-11 font-normal">
              <Checkbox
                checked={draft.restrictions.includes(r)}
                onCheckedChange={(on) => toggleRestriction(r, on)}
              />
              {ALLERGY_LABELS[r]}
            </Label>
          ))}
        </div>
      </FieldSet>

      <Field>
        <FieldLabel htmlFor={`${id}-food`}>Alimentos que no come</FieldLabel>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 stroke-[1.75] text-muted-foreground"
            aria-hidden
          />
          <Input
            id={`${id}-food`}
            type="search"
            value={query}
            placeholder="Busca un ingrediente, ej.: champiñones"
            autoComplete="off"
            className="pl-10"
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {q && results.length === 0 && (
          <FieldDescription>No encontramos ese alimento en el catálogo. Prueba con otro nombre.</FieldDescription>
        )}
        {results.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Resultados">
            {results.map((e) => (
              <li key={e.code}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    set({ excludedCodes: [...draft.excludedCodes, e.code] })
                    setQuery("")
                  }}
                >
                  {e.ingredient}
                </Button>
              </li>
            ))}
          </ul>
        )}
        {draft.excludedCodes.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="No come">
            {draft.excludedCodes.map((code) => {
              const label = getEntry(code)?.ingredient ?? code
              return (
                <li
                  key={code}
                  className="flex h-9 items-center gap-1 rounded-sm border border-input pl-3 text-sm"
                >
                  {label}
                  <button
                    type="button"
                    aria-label={`Quitar ${label}`}
                    className="flex size-9 items-center justify-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => set({ excludedCodes: draft.excludedCodes.filter((c) => c !== code) })}
                  >
                    <X className="size-4 stroke-[1.75]" aria-hidden />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </Field>
    </section>
  )
}
