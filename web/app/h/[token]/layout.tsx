import type { Metadata } from "next"

import { AppNav } from "@/components/app-nav"
import { InactiveLink, SharedBanner } from "@/components/shared-notices"
import { sharedIntro } from "@/lib/permissions"
import { getViewer } from "@/lib/viewer"

export const metadata: Metadata = {
  title: "Semana compartida · CeroSobra",
  // A shared link is private to the house: keep it out of search engines.
  robots: { index: false, follow: false },
}

/**
 * Wireframe 9. Anyone with the link may open it, without an account. An expired or
 * revoked link shows only "Este enlace ya no está activo", with no household data.
 */
export default async function SharedLayout(props: LayoutProps<"/h/[token]">) {
  const { token } = await props.params
  const viewer = await getViewer(token)
  if (viewer.kind !== "link") return <InactiveLink />

  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <AppNav base={`/h/${token}`} shared />
      <div className="flex-1 pb-20 md:pb-0">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-4 py-8 md:px-8">
          <div className="print:hidden">
            <SharedBanner>{sharedIntro(viewer.permissions, viewer.ownerAlias)}</SharedBanner>
          </div>
          {props.children}
        </div>
      </div>
    </div>
  )
}
