import { notFound, redirect } from "next/navigation"

import { NoSharedWeek, NotAllowed } from "@/components/shared-notices"
import { viewContext, type ViewContext } from "@/components/views/context"
import { findActiveWeekId } from "@/lib/db/queries/week"
import { type Action, can, notAllowedMessage } from "@/lib/permissions"
import { nextOwnerRoute } from "@/lib/session"
import { getViewer } from "@/lib/viewer"

/** The owner's active week, or the first step they still have to do. */
export async function ownerContext(): Promise<ViewContext> {
  const viewer = await getViewer()
  if (viewer.kind !== "owner") notFound()
  const weekId = await findActiveWeekId(viewer.householdId)
  if (!weekId) redirect(await nextOwnerRoute(viewer.householdId))
  return viewContext(viewer, weekId)
}

/**
 * A screen of /h/[token]: the link's week if the link may do `action`. The layout
 * already shows "Este enlace ya no está activo" for an inactive link, so here that
 * case renders nothing.
 */
export async function sharedScreen(
  token: string,
  action: Action,
  render: (ctx: ViewContext) => React.ReactNode | Promise<React.ReactNode>,
): Promise<React.ReactNode> {
  const viewer = await getViewer(token)
  if (viewer.kind !== "link") return null
  if (!can(viewer, action)) return <NotAllowed message={notAllowedMessage([action], viewer.ownerAlias)} />
  const weekId = await findActiveWeekId(viewer.householdId)
  if (!weekId) return <NoSharedWeek ownerAlias={viewer.ownerAlias} />
  return render(viewContext(viewer, weekId))
}
