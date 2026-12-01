"use client"

import { ShoppingCart } from "lucide-react"
import { useState, useTransition } from "react"

import { buildCart } from "@/app/week/cart/actions"
import { Button } from "@/components/ui/button"

/** "Armar carrito en Jumbo". Disabled while it runs; the server also saves one purchase per list. */
export function BuildCartButton({
  weekId,
  disabled,
  disabledReason,
  token,
}: {
  weekId: string
  disabled: boolean
  disabledReason?: string
  token?: string
}) {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const message = disabled ? disabledReason : error
  return (
    <div className="flex flex-col gap-2">
      <Button
        className="w-full"
        disabled={disabled || pending}
        aria-describedby={message ? "build-cart-message" : undefined}
        onClick={() =>
          startTransition(async () => {
            const result = await buildCart(weekId, token)
            setError(result?.error ?? null)
          })
        }
      >
        <ShoppingCart aria-hidden />
        Armar carrito en Jumbo
      </Button>
      {message && (
        <p id="build-cart-message" role="status" className="text-sm">
          {message}
        </p>
      )}
    </div>
  )
}
