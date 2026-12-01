"use client"

import { useState, useTransition } from "react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { PEOPLE_MESSAGES } from "@/lib/people"

/** DESIGN.md §6.1: a destructive button always asks first. */
export function ConfirmButton({
  label,
  title,
  description,
  keepLabel,
  action,
}: {
  label: string
  title: string
  description: string
  keepLabel: string
  action: () => Promise<{ error: string } | void>
}) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <div className="flex flex-col gap-2">
      <Button variant="destructive" className="w-full sm:w-fit" onClick={() => setOpen(true)}>
        {label}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <AlertDialog open={open} onOpenChange={(o) => !o && setOpen(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{keepLabel}</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  try {
                    const result = await action()
                    if (result?.error) setError(result.error)
                  } catch (e) {
                    if (e && typeof e === "object" && "digest" in e) throw e
                    setError(PEOPLE_MESSAGES.unexpected)
                  }
                  setOpen(false)
                })
              }
            >
              {label}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
