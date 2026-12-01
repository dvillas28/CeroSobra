import { cache } from "react"

import { findLinkByToken } from "@/lib/db/queries/links"
import { type Action, assertCan, ForbiddenError, notAllowedMessage, type Viewer } from "@/lib/permissions"
import { requireOwner } from "@/lib/session"
import { LINK_MESSAGES, linkStatus } from "@/lib/share-token"

export type Inactive = { kind: "inactive" }

/**
 * Without a token: the signed-in owner (or a redirect to /sign-in). With a token:
 * the shared link and its permissions, or "inactive" if it expired, was revoked or
 * does not exist (design §5.9). A token always wins, so the owner sees a link as the
 * rest of the house does.
 */
export const getViewer = cache(async (token?: string): Promise<Viewer | Inactive> => {
  if (token === undefined) {
    const { userId, householdId } = await requireOwner()
    return { kind: "owner", userId, householdId }
  }
  if (typeof token !== "string" || !/^[A-Za-z0-9_-]{22}$/.test(token)) return { kind: "inactive" }
  const link = await findLinkByToken(token)
  if (!link || linkStatus(link, new Date()) !== "active") return { kind: "inactive" }
  return {
    kind: "link",
    linkId: link.id,
    token: link.token,
    householdId: link.householdId,
    ownerAlias: link.ownerAlias,
    permissions: {
      canMarkAteOut: link.canMarkAteOut,
      canMarkHave: link.canMarkHave,
      canChangeDish: link.canChangeDish,
      canBuildCart: link.canBuildCart,
    },
  }
})

/**
 * The first line of every Server Action a link can use: the viewer if it may do
 * `action`, or the message to show. A call with a token for an action the link does
 * not have is rejected here, even if it skips the interface.
 */
export async function authorize(token: string | undefined, action: Action): Promise<Viewer | { error: string }> {
  const viewer = await getViewer(token)
  if (viewer.kind === "inactive") return { error: `${LINK_MESSAGES.inactiveTitle}. ${LINK_MESSAGES.inactive}` }
  try {
    assertCan(viewer, action)
  } catch (error) {
    if (error instanceof ForbiddenError && viewer.kind === "link") {
      return { error: notAllowedMessage([action], viewer.ownerAlias) }
    }
    throw error
  }
  return viewer
}

/** Where the viewer's week lives: /week for the owner, /h/{token} for a link. */
export function weekBase(viewer: Viewer): string {
  return viewer.kind === "owner" ? "/week" : `/h/${viewer.token}`
}
