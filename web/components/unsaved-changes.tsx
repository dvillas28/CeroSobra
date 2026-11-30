"use client"

import { TriangleAlert } from "lucide-react"
import { useRouter } from "next/navigation"

import { Alert, AlertDescription } from "@/components/ui/alert"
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
import { useUnsavedChanges } from "@/hooks/use-unsaved-changes"

/**
 * DESIGN.md §6.6: while a form has unsaved changes, a notice goes before its save
 * button, and leaving by a link asks first in a dialog ("Seguir editando" or
 * "Salir sin guardar"). `saveLabel` is the save button's text.
 */
export function UnsavedChanges({ dirty, saveLabel }: { dirty: boolean; saveLabel: string }) {
  const router = useRouter()
  const { pendingHref, stay } = useUnsavedChanges(dirty)

  return (
    <>
      {dirty && (
        <Alert variant="warning" role="status">
          <TriangleAlert aria-hidden />
          <AlertDescription>
            Tienes cambios sin guardar. Presiona &quot;{saveLabel}&quot; para no perderlos.
          </AlertDescription>
        </Alert>
      )}
      <AlertDialog open={pendingHref !== null} onOpenChange={(open) => !open && stay()}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Sales sin guardar?</AlertDialogTitle>
            <AlertDialogDescription>
              Tienes cambios sin guardar. Si sales ahora, se pierden. Para no perderlos, vuelve y presiona &quot;
              {saveLabel}&quot;.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Seguir editando</AlertDialogCancel>
            <Button
              variant="destructive"
              onClick={() => {
                const href = pendingHref
                stay()
                if (href) router.push(href)
              }}
            >
              Salir sin guardar
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
