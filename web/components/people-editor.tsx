"use client"

import { CircleAlert, Pencil, User, UserPlus } from "lucide-react"
import Link from "next/link"
import { useState, useTransition } from "react"

import { savePeople } from "@/app/onboarding/people/actions"
import { type PersonDraft, PersonForm } from "@/components/person-form"
import { UnsavedChanges } from "@/components/unsaved-changes"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button, buttonVariants } from "@/components/ui/button"
import { AGE_BAND_LABELS } from "@/lib/labels"
import { type PeopleError, type PersonInput, PEOPLE_MESSAGES, describePerson, findPeopleError } from "@/lib/people"
import { parseDecimal } from "@/lib/portion"
import { cn } from "@/lib/utils"

function newDraft(): PersonDraft {
  return {
    key: crypto.randomUUID(),
    alias: "",
    ageBand: "adult",
    appetite: "normal",
    restrictions: [],
    excludedCodes: [],
    manualText: "",
  }
}

/** A typed but invalid manual portion becomes NaN so validation reports it. */
function toInput(draft: PersonDraft): PersonInput {
  const text = draft.manualText.trim()
  return {
    id: draft.id,
    alias: draft.alias,
    ageBand: draft.ageBand,
    appetite: draft.appetite,
    restrictions: draft.restrictions,
    excludedCodes: draft.excludedCodes,
    manualFactor: text ? (parseDecimal(text) ?? Number.NaN) : undefined,
    bodyFactor: draft.bodyFactor,
  }
}

/** `place` "settings" is Ajustes del hogar: it saves and goes back there. */
export function PeopleEditor({
  initial,
  place = "onboarding",
}: {
  initial: PersonDraft[]
  place?: "onboarding" | "settings"
}) {
  const [drafts, setDrafts] = useState<PersonDraft[]>(initial.length > 0 ? initial : [newDraft()])
  const [openKey, setOpenKey] = useState<string | null>(initial.length > 0 ? null : drafts[0]?.key)
  const [error, setError] = useState<PeopleError | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const [saved] = useState(() => JSON.stringify(initial.map(toInput)))
  const dirty = place === "settings" && JSON.stringify(drafts.map(toInput)) !== saved

  /** Validates everyone; a problem opens the person it belongs to. */
  function check(): boolean {
    const problem = findPeopleError(drafts.map(toInput))
    setError(problem)
    if (problem?.index != null) setOpenKey(drafts[problem.index].key)
    return problem === null
  }

  /** Checks the household before closing the open card. */
  function canLeaveOpenCard(): boolean {
    return openKey === null || check()
  }

  function addPerson() {
    if (!canLeaveOpenCard()) return
    const closing = drafts.find((d) => d.key === openKey)
    setStatus(closing ? `Agregaste a ${closing.alias.trim()} a tu casa.` : null)
    const draft = newDraft()
    setDrafts([...drafts, draft])
    setOpenKey(draft.key)
  }

  function editPerson(key: string) {
    if (!canLeaveOpenCard()) return
    setStatus(null)
    setOpenKey(key)
  }

  function removePerson(key: string) {
    setDrafts(drafts.filter((d) => d.key !== key))
    if (openKey === key) setOpenKey(null)
    setError(null)
    setStatus(null)
  }

  function saveAndContinue() {
    if (!check()) return
    const people = drafts.map(toInput)
    startTransition(async () => {
      try {
        const result = await savePeople(people, place)
        if (result?.error) setError({ message: result.error, index: null, field: null })
      } catch (e) {
        // redirect() is thrown on purpose; anything else is unexpected.
        if (e instanceof Error && e.message === "NEXT_REDIRECT") throw e
        if (e && typeof e === "object" && "digest" in e) throw e
        setError({ message: PEOPLE_MESSAGES.unexpected, index: null, field: null })
      }
    })
  }

  const openIndex = drafts.findIndex((d) => d.key === openKey)
  const errorInCard = error !== null && error.index !== null && error.index === openIndex && error.field !== null

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-3">
        {drafts.map((draft) =>
          draft.key === openKey ? (
            <li key={draft.key}>
              <PersonForm
                draft={draft}
                errors={errorInCard && error.field ? { [error.field]: error.message } : {}}
                onChange={(next) => setDrafts(drafts.map((d) => (d.key === next.key ? next : d)))}
                onRemove={() => removePerson(draft.key)}
                bodyDataHref={place === "settings" && draft.id ? `/settings/people/${draft.id}` : undefined}
              />
            </li>
          ) : (
            <li
              key={draft.key}
              className="flex items-start justify-between gap-4 rounded-lg border border-border bg-card p-4"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="flex items-center gap-2 text-base font-bold">
                  <User className="size-5 shrink-0 stroke-[1.75]" aria-hidden />
                  {draft.alias} · {AGE_BAND_LABELS[draft.ageBand]}
                </p>
                <p className="text-sm text-muted-foreground">{describePerson(toInput(draft))}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => editPerson(draft.key)}
                aria-label={`Editar a ${draft.alias}`}
              >
                <Pencil aria-hidden />
                Editar
              </Button>
            </li>
          ),
        )}
      </ul>

      <p role="status" className="text-base text-secondary-foreground empty:hidden">
        {status}
      </p>

      <Button variant="outline" onClick={addPerson} className="w-full sm:w-fit">
        <UserPlus aria-hidden />
        Agregar persona
      </Button>

      {error && !errorInCard && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      <UnsavedChanges dirty={dirty && !pending} saveLabel="Guardar personas" />

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
        {place === "settings" && (
          <Link href="/settings" className={cn(buttonVariants({ variant: "outline" }), "w-full sm:mr-auto sm:w-fit")}>
            Volver a Ajustes del hogar
          </Link>
        )}
        <Button onClick={saveAndContinue} disabled={pending} className="w-full sm:w-fit">
          {place === "settings" ? "Guardar personas" : "Continuar a la rutina"}
        </Button>
      </div>
    </div>
  )
}
