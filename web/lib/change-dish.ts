export const CHANGE_MESSAGES = {
  invalid:
    "No pudimos armar un plato que cumpla las reglas de esta comida. Vuelve a intentarlo o elige uno del recetario.",
  unavailable: "No pudimos conectarnos para armar el plato. Revisa tu conexión y vuelve a intentarlo.",
} as const

/** Where "Cambiar plato" goes back to. */
export type ChangeFrom = "week" | "menu"

/** `base` is /week for the owner and /h/{token} for a shared link. */
export function returnPath(from: ChangeFrom, base = "/week"): string {
  return from === "menu" ? `${base}/menu` : base
}
