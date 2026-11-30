"use client"

import { ArrowUpRight, Check, Copy } from "lucide-react"
import { useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"

/**
 * "Abrir carrito en Jumbo", "Copiar enlace" and the link. The copy confirmation has
 * its own line, always reserved, so the buttons and the card keep their size.
 */
export function CartLinkCard({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ className: "w-full sm:w-fit" })}>
          <ArrowUpRight aria-hidden />
          Abrir carrito en Jumbo
        </a>
        <Button
          variant="outline"
          className="w-full sm:w-fit"
          onClick={async () => {
            await navigator.clipboard.writeText(url)
            setCopied(true)
          }}
        >
          <Copy aria-hidden />
          Copiar enlace
        </Button>
      </div>
      <p className="text-sm break-all text-muted-foreground">{url}</p>
      <p role="status" className="flex min-h-5 items-center gap-1 text-sm font-bold">
        {copied && (
          <>
            <Check className="size-4 stroke-[2]" aria-hidden />
            Copiaste el enlace del carrito.
          </>
        )}
      </p>
    </div>
  )
}
