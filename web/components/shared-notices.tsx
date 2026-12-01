import { Link2, Lock } from "lucide-react"

import { BrandMark } from "@/components/brand-mark"
import { LINK_MESSAGES } from "@/lib/share-token"

/** Wireframe 9, enlace vencido: no data from the household, only how to continue. */
export function InactiveLink() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[720px] flex-col justify-center gap-4 px-4 py-12">
      <p className="flex items-center gap-2.5 font-display text-title">
        <BrandMark />
        CeroSobra
      </p>
      <h1 className="text-display">{LINK_MESSAGES.inactiveTitle}</h1>
      <p className="text-body-lg text-muted-foreground">{LINK_MESSAGES.inactive}</p>
    </main>
  )
}

/** DESIGN.md §6.9: the band on top of the shared view, in harina. */
export function SharedBanner({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-lg border border-dashed border-input bg-muted p-4 text-base">
      <Link2 className="mt-0.5 size-5 shrink-0 stroke-[1.75]" aria-hidden />
      <span>{children}</span>
    </p>
  )
}

/** A screen of an action the link does not have: what is off and who to ask. */
export function NotAllowed({ message }: { message: string }) {
  return (
    <main className="flex max-w-[720px] flex-col gap-4">
      <p role="status" className="flex items-start gap-2 rounded-lg bg-muted p-4 text-base">
        <Lock className="mt-1 size-4 shrink-0 stroke-[1.75]" aria-hidden />
        {message}
      </p>
    </main>
  )
}

/** The household has no active week yet. */
export function NoSharedWeek() {
  return (
    <main className="flex max-w-[720px] flex-col gap-2">
      <h1 className="text-display">Todavía no hay una semana armada</h1>
      <p className="text-body-lg text-muted-foreground">
        Cuando quien te compartió el enlace la arme, aquí verás el menú y la lista.
      </p>
    </main>
  )
}
