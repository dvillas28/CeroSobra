"use server"

import { redirect } from "next/navigation"

import { createLink, revokeLink } from "@/lib/db/queries/links"
import type { LinkPermissions } from "@/lib/permissions"
import { PEOPLE_MESSAGES } from "@/lib/people"
import { generateShareToken, MAX_LABEL_LENGTH, validateLinkInput } from "@/lib/share-token"
import { authorize } from "@/lib/viewer"

/** "Crear enlace": only the owner, never through a link (rule 8). */
export async function createShareLink(input: {
  label: string
  days: number
  permissions: LinkPermissions
}): Promise<{ error: string } | void> {
  const viewer = await authorize(undefined, "manage_household")
  if ("error" in viewer) return viewer
  const invalid = validateLinkInput(input)
  if (invalid) return { error: invalid }
  const p = input.permissions
  const permissions: LinkPermissions = {
    canMarkAteOut: p?.canMarkAteOut === true,
    canMarkHave: p?.canMarkHave === true,
    canChangeDish: p?.canChangeDish === true,
    canBuildCart: p?.canBuildCart === true,
  }

  let id: string
  try {
    id = await createLink({
      householdId: viewer.householdId,
      token: generateShareToken(),
      label: input.label.trim().slice(0, MAX_LABEL_LENGTH),
      days: input.days,
      permissions,
      now: new Date(),
    })
  } catch (error) {
    console.error("Create link failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  redirect(`/settings/links?created=${id}`)
}

/** "Revocar enlace": whoever opens it afterwards sees that it is no longer active. */
export async function revokeShareLink(linkId: string): Promise<{ error: string } | void> {
  const viewer = await authorize(undefined, "manage_household")
  if ("error" in viewer) return viewer
  try {
    await revokeLink(viewer.householdId, linkId, new Date())
  } catch (error) {
    console.error("Revoke link failed", error)
    return { error: PEOPLE_MESSAGES.unexpected }
  }
  redirect(`/settings/links?revoked=${linkId}`)
}
