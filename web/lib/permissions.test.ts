import { describe, expect, it } from "vitest"

import {
  type Action,
  assertCan,
  can,
  DEFAULT_PERMISSIONS,
  ForbiddenError,
  notAllowedMessage,
  sharedIntro,
  type Viewer,
} from "@/lib/permissions"

const owner: Viewer = { kind: "owner", userId: "u1", householdId: "h1" }
const link = (permissions = DEFAULT_PERMISSIONS): Viewer => ({
  kind: "link",
  linkId: "l1",
  token: "t",
  householdId: "h1",
  ownerAlias: "Cami",
  permissions,
})
const ALL: Action[] = [
  "view",
  "mark_ate_out",
  "mark_have",
  "change_dish",
  "build_cart",
  "manage_household",
  "view_body_data",
]

describe("can", () => {
  it("lets the owner do everything", () => {
    for (const action of ALL) expect(can(owner, action)).toBe(true)
  })

  it("never lets a link manage the household or see body data", () => {
    const all = { canMarkAteOut: true, canMarkHave: true, canChangeDish: true, canBuildCart: true }
    expect(can(link(all), "manage_household")).toBe(false)
    expect(can(link(all), "view_body_data")).toBe(false)
  })

  it("gives a default link ate out and already have, but not change dish or the cart", () => {
    expect(DEFAULT_PERMISSIONS).toEqual({
      canMarkAteOut: true,
      canMarkHave: true,
      canChangeDish: false,
      canBuildCart: false,
    })
    expect(can(link(), "mark_ate_out")).toBe(true)
    expect(can(link(), "mark_have")).toBe(true)
    expect(can(link(), "change_dish")).toBe(false)
    expect(can(link(), "build_cart")).toBe(false)
  })

  it("always lets a link view", () => {
    const none = { canMarkAteOut: false, canMarkHave: false, canChangeDish: false, canBuildCart: false }
    expect(can(link(none), "view")).toBe(true)
  })
})

describe("assertCan", () => {
  it("throws ForbiddenError for an action the link does not have", () => {
    expect(() => assertCan(link(), "change_dish")).toThrow(ForbiddenError)
    expect(() => assertCan(link(), "mark_have")).not.toThrow()
  })
})

describe("shared texts", () => {
  it("names what is not enabled and who to ask", () => {
    expect(notAllowedMessage(["change_dish", "build_cart"], "Cami")).toBe(
      '"Cambiar plato" y "Armar carrito en Jumbo" no están habilitados en este enlace. Si los necesitas, pídeselo a Cami.',
    )
    expect(notAllowedMessage(["build_cart"], "Cami")).toBe(
      '"Armar carrito en Jumbo" no está habilitado en este enlace. Si lo necesitas, pídeselo a Cami.',
    )
  })

  it("says what the link allows", () => {
    expect(sharedIntro(DEFAULT_PERMISSIONS, "Cami")).toBe(
      'Entraste con el enlace que te compartió Cami. Puedes ver el menú y la lista, y marcar "Comí afuera" y "Ya lo tengo".',
    )
    expect(
      sharedIntro({ canMarkAteOut: false, canMarkHave: false, canChangeDish: false, canBuildCart: false }, "Cami"),
    ).toBe("Entraste con el enlace que te compartió Cami. Puedes ver el menú y la lista.")
  })
})
