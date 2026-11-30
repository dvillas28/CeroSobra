"use client"

import { Copy } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

export function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex flex-col gap-1">
      <Button
        variant="outline"
        onClick={async () => {
          await navigator.clipboard.writeText(url)
          setCopied(true)
        }}
      >
        <Copy aria-hidden />
        Copiar enlace
      </Button>
      <p role="status" className="text-sm empty:hidden">
        {copied ? "Copiaste el enlace del carrito." : ""}
      </p>
    </div>
  )
}
