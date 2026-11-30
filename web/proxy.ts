import { getSessionCookie } from "better-auth/cookies"
import { NextResponse, type NextRequest } from "next/server"

/**
 * Optimistic check only: without a session cookie, owner pages go to /sign-in.
 * The real check is requireOwner() in each page and Server Action.
 * /h/* (shared links) and /api/auth/* stay public.
 */
export function proxy(request: NextRequest) {
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL("/sign-in", request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/week/:path*", "/onboarding/:path*", "/settings/:path*"],
}
