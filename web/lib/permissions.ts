/**
 * Who is looking and what they may do (rule 8 of SPEC.md §6). The owner can do
 * everything; a shared link only what its permissions say, and never manage the
 * household or see body data. Every Server Action usable by a link checks this.
 */

export type LinkPermissions = {
  canMarkAteOut: boolean
  canMarkHave: boolean
  canChangeDish: boolean
  canBuildCart: boolean
}

export type Viewer =
  | { kind: "owner"; userId: string; householdId: string }
  | {
      kind: "link"
      linkId: string
      token: string
      householdId: string
      ownerAlias: string
      permissions: LinkPermissions
    }

export type Action =
  | "view"
  | "mark_ate_out"
  | "mark_have"
  | "change_dish"
  | "build_cart"
  | "manage_household"
  | "view_body_data"

/** Wireframe 8: "Comí afuera" and "Ya lo tengo" come checked. */
export const DEFAULT_PERMISSIONS: LinkPermissions = {
  canMarkAteOut: true,
  canMarkHave: true,
  canChangeDish: false,
  canBuildCart: false,
}

const LINK_ACTIONS: Partial<Record<Action, keyof LinkPermissions>> = {
  mark_ate_out: "canMarkAteOut",
  mark_have: "canMarkHave",
  change_dish: "canChangeDish",
  build_cart: "canBuildCart",
}

export function can(viewer: Viewer, action: Action): boolean {
  if (viewer.kind === "owner") return true
  if (action === "view") return true
  const key = LINK_ACTIONS[action]
  return key ? viewer.permissions[key] : false
}

export class ForbiddenError extends Error {
  constructor(readonly action: Action) {
    super(`Not allowed: ${action}`)
    this.name = "ForbiddenError"
  }
}

export function assertCan(viewer: Viewer, action: Action): void {
  if (!can(viewer, action)) throw new ForbiddenError(action)
}

/** Button names, as in textos-interfaz.md §9. */
const ACTION_NAMES: Partial<Record<Action, string>> = {
  mark_ate_out: "Comí afuera",
  mark_have: "Ya lo tengo",
  change_dish: "Cambiar plato",
  build_cart: "Armar carrito en Jumbo",
}

function joinY(words: string[]): string {
  return words.length <= 1 ? (words[0] ?? "") : `${words.slice(0, -1).join(", ")} y ${words.at(-1)}`
}

/** '"Cambiar plato" no está habilitado en este enlace. Si lo necesitas, pídeselo a Cami.' */
export function notAllowedMessage(actions: Action[], ownerAlias: string): string {
  const names = joinY(actions.map((a) => `"${ACTION_NAMES[a] ?? a}"`))
  return actions.length === 1
    ? `${names} no está habilitado en este enlace. Si lo necesitas, pídeselo a ${ownerAlias}.`
    : `${names} no están habilitados en este enlace. Si los necesitas, pídeselo a ${ownerAlias}.`
}

/** The link's actions that are turned off, in the order they are shown. */
export function disabledActions(permissions: LinkPermissions): Action[] {
  return (["mark_ate_out", "mark_have", "change_dish", "build_cart"] as const).filter(
    (a) => !permissions[LINK_ACTIONS[a]!],
  )
}

/** The banner of the shared view: what this link lets you do. */
export function sharedIntro(permissions: LinkPermissions, ownerAlias: string): string {
  const marks = [
    permissions.canMarkAteOut && '"Comí afuera"',
    permissions.canMarkHave && '"Ya lo tengo"',
  ].filter((x): x is string => Boolean(x))
  const parts = [
    marks.length > 0 && `marcar ${joinY(marks)}`,
    permissions.canChangeDish && "cambiar platos",
    permissions.canBuildCart && "armar el carrito en Jumbo",
  ].filter((x): x is string => Boolean(x))
  const can = parts.length > 0 ? `, y ${joinY(parts)}` : ""
  return `Entraste con el enlace que te compartió ${ownerAlias}. Puedes ver el menú y la lista${can}.`
}

/** "Puede: comí afuera, ya lo tengo" in Ajustes › Enlaces compartidos. */
export function permissionSummary(permissions: LinkPermissions): string {
  const names = [
    permissions.canMarkAteOut && "comí afuera",
    permissions.canMarkHave && "ya lo tengo",
    permissions.canChangeDish && "cambiar plato",
    permissions.canBuildCart && "armar el carrito",
  ].filter(Boolean)
  return names.length > 0 ? `Puede: ${names.join(", ")}` : "Puede: solo ver el menú y la lista"
}
