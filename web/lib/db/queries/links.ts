import { and, desc, eq, isNull } from "drizzle-orm"

import { db } from "@/lib/db"
import { shareLink } from "@/lib/db/schema"
import type { LinkPermissions } from "@/lib/permissions"

export type ShareLinkRow = typeof shareLink.$inferSelect

const DAY_MS = 24 * 60 * 60 * 1000

export async function createLink(input: {
  householdId: string
  token: string
  label: string
  days: number
  permissions: LinkPermissions
  now: Date
}): Promise<string> {
  const [row] = await db
    .insert(shareLink)
    .values({
      householdId: input.householdId,
      token: input.token,
      label: input.label.trim(),
      ...input.permissions,
      expiresAt: new Date(input.now.getTime() + input.days * DAY_MS),
    })
    .returning({ id: shareLink.id })
  return row.id
}

/** The household's links, newest first. */
export async function listLinks(householdId: string): Promise<ShareLinkRow[]> {
  return db.select().from(shareLink).where(eq(shareLink.householdId, householdId)).orderBy(desc(shareLink.createdAt))
}

/** Revokes one of the household's links; revoking twice keeps the first date. */
export async function revokeLink(householdId: string, linkId: string, now: Date): Promise<boolean> {
  const rows = await db
    .update(shareLink)
    .set({ revokedAt: now })
    .where(and(eq(shareLink.id, linkId), eq(shareLink.householdId, householdId), isNull(shareLink.revokedAt)))
    .returning({ id: shareLink.id })
  return rows.length > 0
}

/** The link with this token. Reads only share_link: never people, body data or the account (rule 8). */
export async function findLinkByToken(token: string): Promise<ShareLinkRow | null> {
  const [link] = await db.select().from(shareLink).where(eq(shareLink.token, token))
  return link ?? null
}
