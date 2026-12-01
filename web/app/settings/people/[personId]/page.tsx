import { ArrowLeft, Lock } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { deleteBodyData } from "@/app/settings/people/[personId]/actions"
import { type BodyFields, BodyDataForm } from "@/components/body-data-form"
import { ConfirmButton } from "@/components/confirm-button"
import { buttonVariants } from "@/components/ui/button"
import { loadPersonWithBodyData } from "@/lib/db/queries/household"
import { assertCan } from "@/lib/permissions"
import { portionWords } from "@/lib/people"
import { formatFactor } from "@/lib/portion"
import { getViewer } from "@/lib/viewer"

export const metadata: Metadata = { title: "Porción con sus datos · Ajustes del hogar · CeroSobra" }

function decimal(n: number): string {
  return String(n).replace(".", ",")
}

/** Wireframe 1, "Calcular la porción con sus datos (opcional)", for one person. Owner only. */
export default async function Page(props: PageProps<"/settings/people/[personId]">) {
  const { personId } = await props.params
  const { saved, deleted } = await props.searchParams
  const viewer = await getViewer()
  if (viewer.kind !== "owner") notFound()
  assertCan(viewer, "view_body_data")
  const row = await loadPersonWithBodyData(viewer.householdId, personId)
  if (!row) notFound()
  const { person, body } = row

  const initial: BodyFields = body
    ? {
        weight: decimal(body.weightKg),
        height: decimal(body.heightCm),
        age: String(body.age),
        sex: body.sex,
        activity: body.activity,
      }
    : { weight: "", height: "", age: "", sex: "", activity: "" }
  const confirmation =
    saved !== undefined
      ? `Guardaste la porción de ${person.alias}: ${portionWords(person.portionFactor)}.`
      : deleted !== undefined
        ? `Borramos los datos del cuerpo de ${person.alias}. Su porción queda en ${formatFactor(person.portionFactor)}.`
        : null

  return (
    <main className="flex max-w-[720px] flex-col gap-6">
      <Link href="/settings/people" className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
        <ArrowLeft aria-hidden />
        Volver a las personas
      </Link>
      <div className="flex flex-col gap-2">
        <h1 className="text-display">Porción de {person.alias} con sus datos</h1>
        <p className="text-body-lg text-muted-foreground">
          Hoy su porción es {portionWords(person.portionFactor)}. Con peso, altura, edad, sexo y actividad física la
          calculamos más ajustada.
        </p>
      </div>
      {confirmation && (
        <p role="status" className="text-body-lg text-secondary-foreground">
          {confirmation}
        </p>
      )}

      <BodyDataForm
        key={String(saved ?? deleted ?? "edit")}
        personId={person.id}
        alias={person.alias}
        initial={initial}
        initialConsent={body !== null}
      />

      {body && (
        <section className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
          <h2 className="flex items-center gap-2 text-title">
            <Lock className="size-6 stroke-[1.75]" aria-hidden />
            Datos guardados
          </h2>
          <p className="text-base">
            Guardaste los datos del cuerpo de {person.alias} con tu consentimiento. Si los borras, su porción se
            mantiene.
          </p>
          <ConfirmButton
            label="Borrar sus datos del cuerpo"
            title={`¿Borras los datos del cuerpo de ${person.alias}?`}
            description={`Su porción queda en ${formatFactor(person.portionFactor)}. No se puede deshacer.`}
            keepLabel="Mantener datos"
            action={deleteBodyData.bind(null, person.id)}
          />
        </section>
      )}
    </main>
  )
}
