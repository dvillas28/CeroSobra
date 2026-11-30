"use client"

import { useEffect } from "react"

export const UNSAVED_MESSAGES = {
  leave: "Tienes cambios sin guardar. ¿Sales sin guardarlos?",
} as const

/**
 * While a form has unsaved changes, leaving the page asks first: a link to another
 * page (Volver, the sidebar or the tabs) shows a confirmation, and reloading or
 * closing the tab shows the browser's own warning. Saving navigates without asking.
 */
export function useUnsavedChanges(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return

    function onBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault()
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
      const link = (event.target as Element | null)?.closest?.("a[href]")
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return
      if (!window.confirm(UNSAVED_MESSAGES.leave)) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    window.addEventListener("beforeunload", onBeforeUnload)
    // Capture phase, so it runs before Next's <Link> navigates.
    document.addEventListener("click", onClick, true)
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload)
      document.removeEventListener("click", onClick, true)
    }
  }, [dirty])
}
