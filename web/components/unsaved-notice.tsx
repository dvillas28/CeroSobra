import { TriangleAlert } from "lucide-react"

import { Alert, AlertDescription } from "@/components/ui/alert"

/** DESIGN.md §6.6 (atención): shown next to the save button while there are unsaved changes. */
export function UnsavedNotice({ saveLabel }: { saveLabel: string }) {
  return (
    <Alert variant="warning" role="status">
      <TriangleAlert aria-hidden />
      <AlertDescription>
        Tienes cambios sin guardar. Presiona &quot;{saveLabel}&quot; para no perderlos.
      </AlertDescription>
    </Alert>
  )
}
