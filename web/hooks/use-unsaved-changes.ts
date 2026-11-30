"use client"

import { useEffect, useState } from "react"

/**
 * While a form has unsaved changes, leaving the page asks first. A link to another
 * page (Volver, the sidebar or the tabs) is held and returned as `pendingHref`, so the
 * screen can show its own dialog; reloading or closing the tab shows the browser's
 * warning. Saving navigates without asking.
 */
export function useUnsavedChanges(dirty: boolean) {
  const [pendingHref, setPendingHref] = useState<string | null>(null)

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
      event.preventDefault()
      event.stopPropagation()
      setPendingHref(url.pathname + url.search)
    }

    window.addEventListener("beforeunload", onBeforeUnload)
    // Capture phase, so it runs before Next's <Link> navigates.
    document.addEventListener("click", onClick, true)
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload)
      document.removeEventListener("click", onClick, true)
    }
  }, [dirty])

  return { pendingHref, stay: () => setPendingHref(null) }
}
