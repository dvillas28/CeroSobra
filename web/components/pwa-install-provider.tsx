"use client"

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react"

type BrowserMode = "ios" | "android" | "desktop" | "standalone"

type InstallPromptEvent = Event & { prompt: () => Promise<unknown> }

const STANDALONE_QUERY = "(display-mode: standalone)"
const DISMISSAL_KEY = "cerosobra:pwa-install-dismissed"

function getBrowserMode(): BrowserMode {
  const browser = navigator as Navigator & { standalone?: boolean }
  if (browser.standalone || window.matchMedia(STANDALONE_QUERY).matches) return "standalone"
  if (/iPhone|iPad|iPod/i.test(browser.userAgent)) return "ios"
  if (/Android/i.test(browser.userAgent)) return "android"
  return "desktop"
}

function subscribeToDisplayMode(onChange: () => void) {
  const query = window.matchMedia(STANDALONE_QUERY)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function readDismissal() {
  try {
    return localStorage.getItem(DISMISSAL_KEY) === "true"
  } catch {
    return false
  }
}

function subscribeToDismissal(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === DISMISSAL_KEY || event.key === null) onChange()
  }
  window.addEventListener("storage", onStorage)
  return () => window.removeEventListener("storage", onStorage)
}

const PwaInstallContext = createContext<{
  mode: BrowserMode | null
  offerDismissed: boolean
  dismissOffer: () => void
  showNativePrompt: () => Promise<boolean>
} | null>(null)

export function PwaInstallProvider({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(subscribeToDisplayMode, getBrowserMode, () => null)
  const savedDismissal = useSyncExternalStore(subscribeToDismissal, readDismissal, () => false)
  const [dismissedHere, setDismissedHere] = useState(false)
  const [installed, setInstalled] = useState(false)
  const promptRef = useRef<InstallPromptEvent | null>(null)

  useEffect(() => {
    // Keep the one-shot event even if it arrives before the first menu is ready.
    function capturePrompt(event: Event) {
      event.preventDefault()
      promptRef.current = event as InstallPromptEvent
    }

    function markInstalled() {
      promptRef.current = null
      setInstalled(true)
    }

    window.addEventListener("beforeinstallprompt", capturePrompt)
    window.addEventListener("appinstalled", markInstalled)
    return () => {
      window.removeEventListener("beforeinstallprompt", capturePrompt)
      window.removeEventListener("appinstalled", markInstalled)
    }
  }, [])

  function dismissOffer() {
    setDismissedHere(true)
    try {
      localStorage.setItem(DISMISSAL_KEY, "true")
    } catch {
      // The offer still stays dismissed on this visit if storage is blocked.
    }
  }

  async function showNativePrompt() {
    const event = promptRef.current
    if (!event) return false
    promptRef.current = null
    try {
      await event.prompt()
      return true
    } catch {
      return false
    }
  }

  return (
    <PwaInstallContext.Provider
      value={{
        mode: installed ? "standalone" : mode,
        offerDismissed: savedDismissal || dismissedHere,
        dismissOffer,
        showNativePrompt,
      }}
    >
      {children}
    </PwaInstallContext.Provider>
  )
}

export function usePwaInstall() {
  const context = useContext(PwaInstallContext)
  if (!context) throw new Error("PWA install controls require PwaInstallProvider")
  return context
}
