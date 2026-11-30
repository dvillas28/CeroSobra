export const CHANGE_MESSAGES = {
  invalid:
    "No pudimos armar un plato que cumpla las reglas de esta comida. Vuelve a intentarlo o elige uno del recetario.",
  unavailable: "No pudimos conectarnos para armar el plato. Revisa tu conexión y vuelve a intentarlo.",
} as const

/** Where "Cambiar plato" goes back to. */
export type ChangeFrom = "week" | "menu"

export function returnPath(from: ChangeFrom): "/week" | "/week/menu" {
  return from === "menu" ? "/week/menu" : "/week"
}
