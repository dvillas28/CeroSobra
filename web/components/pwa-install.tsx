"use client"

import { Info } from "lucide-react"
import { useId, useState } from "react"

import { usePwaInstall } from "@/components/pwa-install-provider"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

function InstallControls({ onDismiss }: { onDismiss?: () => void }) {
  const { mode, showNativePrompt } = usePwaInstall()
  const [expanded, setExpanded] = useState(false)
  const [promptOpen, setPromptOpen] = useState(false)
  const instructionsId = useId()

  async function install() {
    if (expanded) {
      setExpanded(false)
      return
    }
    setPromptOpen(true)
    const prompted = await showNativePrompt()
    setPromptOpen(false)
    if (!prompted) setExpanded(true)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button
          type="button"
          variant="outline"
          aria-expanded={expanded}
          aria-controls={instructionsId}
          disabled={promptOpen}
          onClick={install}
        >
          Instalar CeroSobra
        </Button>
        {onDismiss && (
          <Button type="button" variant="link" onClick={onDismiss} className="px-0">
            Ocultar aviso
          </Button>
        )}
      </div>
      <div id={instructionsId} hidden={!expanded} className="grid gap-3">
        {mode !== "android" && (
          <div>
            <p className="font-bold">En iPhone</p>
            <ol className="list-decimal pl-5">
              <li>Abre CeroSobra en Safari.</li>
              <li>Toca <strong>Compartir</strong> (puede estar en el menú de la página).</li>
              <li>Elige <strong>Agregar a Inicio</strong>.</li>
              <li>Si aparece <strong>Abrir como app web</strong>, actívalo.</li>
              <li>Toca <strong>Agregar</strong>.</li>
            </ol>
          </div>
        )}
        {mode !== "ios" && (
          <div>
            <p className="font-bold">En Android</p>
            <ol className="list-decimal pl-5">
              <li>Abre CeroSobra en Chrome.</li>
              <li>Toca los tres puntos y elige <strong>Instalar y crear acceso directo</strong> o <strong>Agregar a la pantalla principal</strong>.</li>
              <li>Toca <strong>Instalar</strong>.</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  )
}

export function PwaInstallNotice() {
  const { mode, offerDismissed, dismissOffer } = usePwaInstall()
  if (offerDismissed || (mode !== "ios" && mode !== "android")) return null

  return (
    <Alert role="note">
      <Info aria-hidden />
      <AlertTitle>Ten tu menú a mano</AlertTitle>
      <AlertDescription className="flex min-w-0 flex-col gap-3">
        <div>Abre CeroSobra desde el ícono de tu celular.</div>
        <InstallControls onDismiss={dismissOffer} />
      </AlertDescription>
    </Alert>
  )
}

export function PwaInstallSettings() {
  const { mode } = usePwaInstall()
  if (!mode) return null
  if (mode === "standalone") return <p>CeroSobra ya está instalada.</p>
  return <InstallControls />
}
