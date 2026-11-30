"use client"

import { CircleAlert, Pencil, User, UserPlus } from "lucide-react"
import { useState, useTransition } from "react"

import { savePeople } from "@/app/onboarding/people/actions"
import { type PersonDraft, PersonForm } from "@/components/person-form"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AGE_BAND_LABELS } from "@/lib/labels"
import { type PersonInput, PEOPLE_MESSAGES, describePerson, validatePeople } from "@/lib/people"
import { parseDecimal } from "@/lib/portion"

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
  }
}

export function PeopleEditor({ initial }: { initial: PersonDraft[] }) {
  const [drafts, setDrafts] = useState<PersonDraft[]>(initial.length > 0 ? initial : [newDraft()])
  const [openKey, setOpenKey] = useState<string | null>(initial.length > 0 ? null : drafts[0]?.key)
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  /** Checks the household before closing the open card. */
  function canLeaveOpenCard(): boolean {
    if (openKey === null) return true
    const invalid = validatePeople(drafts.map(toInput))
    setError(invalid)
    return invalid === null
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
    const people = drafts.map(toInput)
    const invalid = validatePeople(people)
    setError(invalid)
    if (invalid) return
    startTransition(async () => {
      try {
        const result = await savePeople(people)
        if (result?.error) setError(result.error)
      } catch (e) {
        // redirect() is thrown on purpose; anything else is unexpected.
        if (e instanceof Error && e.message === "NEXT_REDIRECT") throw e
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
    })
  }

  const errorInCard = error !== null && openKey !== null

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-3">
        {drafts.map((draft) =>
          draft.key === openKey ? (
            <li key={draft.key}>
              <PersonForm
                draft={draft}
                error={errorInCard ? error : null}
                onChange={(next) => setDrafts(drafts.map((d) => (d.key === next.key ? next : d)))}
                onRemove={() => removePerson(draft.key)}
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
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex justify-end border-t border-border pt-6">
        <Button onClick={saveAndContinue} disabled={pending} className="w-full sm:w-fit">
          Continuar a la rutina
        </Button>
      </div>
    </div>
  )
}
