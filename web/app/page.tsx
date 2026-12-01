import { redirect } from "next/navigation"

import { LandingPage } from "@/components/landing/landing-page"
import { getSession, nextOwnerRoute, requireOwner } from "@/lib/session"

export default async function Page() {
  if (await getSession()) {
    const { householdId } = await requireOwner()
    redirect(await nextOwnerRoute(householdId))
  }

  return <LandingPage />
}
