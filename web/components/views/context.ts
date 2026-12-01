import { type Action, can, type Viewer } from "@/lib/permissions"
import { weekBase } from "@/lib/viewer"

/** Who sees a week screen, where its links go and which week it is. */
export type ViewContext = { viewer: Viewer; base: string; weekId: string }

export function viewContext(viewer: Viewer, weekId: string): ViewContext {
  return { viewer, base: weekBase(viewer), weekId }
}

export function allows(ctx: ViewContext, action: Action): boolean {
  return can(ctx.viewer, action)
}

/** The shared link's token, to pass to Server Actions; undefined for the owner. */
export function tokenOf(ctx: ViewContext): string | undefined {
  return ctx.viewer.kind === "link" ? ctx.viewer.token : undefined
}
