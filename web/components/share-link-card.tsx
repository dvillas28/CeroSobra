"use client"

import { Ban, Check, Clock, Copy, Eye, Link2 } from "lucide-react"
import { useState, useTransition } from "react"

import { revokeShareLink } from "@/app/settings/links/actions"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button, buttonVariants } from "@/components/ui/button"
import { PEOPLE_MESSAGES } from "@/lib/people"
import type { LinkStatus } from "@/lib/share-token"
import { cn } from "@/lib/utils"

export type LinkView = {
  id: string
  label: string
  token: string
  status: LinkStatus
  /** "vence el mar 1 dic", "venció el dom 22 nov", "revocado el lun 30 nov". */
  when: string
  summary: string
}

const STATUS = {
  active: { text: "activo", icon: Link2 },
  expired: { text: "vencido", icon: Clock },
  revoked: { text: "revocado", icon: Ban },
} as const

/** One link in "Tus enlaces" (wireframe 8): copy, revoke and see it as the house does. */
export function ShareLinkCard({ link }: { link: LinkView }) {
  const [copied, setCopied] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const active = link.status === "active"
  const path = `/h/${link.token}`
  const Icon = STATUS[link.status].icon

  function revoke() {
    startTransition(async () => {
      try {
        const result = await revokeShareLink(link.id)
        if (result?.error) setError(result.error)
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e) throw e
        setError(PEOPLE_MESSAGES.unexpected)
      }
      setConfirm(false)
    })
  }

  return (
    <li
      className={cn(
        "flex flex-col gap-3 rounded-lg p-4",
        active ? "border border-border bg-card" : "border border-dashed border-input bg-muted",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-dish break-words">{link.label}</h3>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-sm border border-input px-2 py-0.5 text-sm",
            active ? "text-foreground" : "text-muted-foreground",
          )}
        >
          <Icon className="size-4 stroke-[1.75]" aria-hidden />
          {STATUS[link.status].text}
        </span>
      </div>
      <p className="text-sm break-all text-muted-foreground">
        …/h/{link.token.slice(0, 8)} · {link.when}
      </p>
      {active && <p className="text-sm">{link.summary}</p>}

      {active && (
        <>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={async () => {
                await navigator.clipboard.writeText(`${window.location.origin}${path}`)
                setCopied(true)
              }}
            >
              <Copy aria-hidden />
              Copiar enlace
            </Button>
            <Button variant="destructive" onClick={() => setConfirm(true)}>
              <Ban aria-hidden />
              Revocar enlace
            </Button>
          </div>
          <a
            href={`${path}?preview`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "link", className: "w-fit px-0" })}
          >
            <Eye aria-hidden />
            Ver como lo ve la casa
          </a>
          <p role="status" className="flex min-h-5 items-center gap-1 text-sm font-bold empty:hidden">
            {copied && (
              <>
                <Check className="size-4 stroke-[2]" aria-hidden />
                Copiaste el enlace. Compártelo con tu casa.
              </>
            )}
          </p>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </>
      )}

      <AlertDialog open={confirm} onOpenChange={(open) => !open && setConfirm(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Revocas el enlace de {link.label}?</AlertDialogTitle>
            <AlertDialogDescription>
              Quien lo abra verá que ya no está activo. No se puede deshacer: si lo necesitas de nuevo, crea otro
              enlace.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Mantener enlace</AlertDialogCancel>
            <Button variant="destructive" disabled={pending} onClick={revoke}>
              Revocar enlace
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  )
}
