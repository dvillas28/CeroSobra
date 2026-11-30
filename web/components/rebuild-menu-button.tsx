"use client"

import { useState, useTransition } from "react"

import { buildMenu } from "@/app/week/menu/actions"
import { Button } from "@/components/ui/button"

export function RebuildMenuButton({ weekId }: { weekId: string }) {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  return (
    <div className="flex flex-col gap-2">
      <Button
        variant="outline"
        className="w-fit"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const result = await buildMenu(weekId)
            setError(result?.error ?? null)
          })
        }
      >
        Volver a armar el menú
      </Button>
      <p role="status" className="text-base empty:hidden">
        {pending ? "Armando las comidas que faltan…" : error}
      </p>
    </div>
  )
}
