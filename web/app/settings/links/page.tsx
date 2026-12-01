import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { type LinkView, ShareLinkCard } from "@/components/share-link-card"
import { ShareLinkForm } from "@/components/share-link-form"
import { buttonVariants } from "@/components/ui/button"
import { formatDay, todayInChile } from "@/lib/dates"
import { listLinks } from "@/lib/db/queries/links"
import { permissionSummary } from "@/lib/permissions"
import { linkStatus } from "@/lib/share-token"
import { requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Enlaces compartidos · Ajustes del hogar · CeroSobra" }

/** Wireframe 8. */
export default async function Page(props: PageProps<"/settings/links">) {
  const { created, revoked } = await props.searchParams
  const { householdId } = await requireOwner()
  const now = new Date()
  const links: LinkView[] = (await listLinks(householdId)).map((l) => {
    const status = linkStatus(l, now)
    const when =
      status === "revoked"
        ? `revocado el ${formatDay(todayInChile(l.revokedAt!))}`
        : status === "expired"
          ? `venció el ${formatDay(todayInChile(l.expiresAt))}`
          : `vence el ${formatDay(todayInChile(l.expiresAt))}`
    return { id: l.id, label: l.label, token: l.token, status, when, summary: permissionSummary(l) }
  })
  const confirmation =
    typeof created === "string" && links.some((l) => l.id === created)
      ? "Creaste el enlace. Cópialo y compártelo con tu casa."
      : typeof revoked === "string" && links.some((l) => l.id === revoked)
        ? "Revocaste el enlace: quien lo abra verá que ya no está activo"
        : null

  return (
    <main className="flex flex-col gap-6">
      <Link href="/settings" className={buttonVariants({ variant: "link", className: "w-fit px-0" })}>
        <ArrowLeft aria-hidden />
        Volver a Ajustes del hogar
      </Link>
      <div className="flex flex-col gap-2">
        <h1 className="text-display">Enlaces compartidos</h1>
        <p className="max-w-[65ch] text-body-lg text-muted-foreground">
          Comparte la semana con el resto de la casa sin que creen una cuenta. Tú eliges qué puede hacer cada enlace.
        </p>
      </div>
      {confirmation && (
        <p role="status" className="text-body-lg text-secondary-foreground">
          {confirmation}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <ShareLinkForm key={typeof created === "string" ? created : "new"} />

        <section className="flex flex-col gap-3">
          <h2 className="text-title">Tus enlaces</h2>
          {links.length === 0 ? (
            <p className="text-base text-muted-foreground">
              Todavía no creas enlaces. Crea uno para que el resto de la casa vea la semana.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <ShareLinkCard key={l.id} link={l} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
