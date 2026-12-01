"use client"

import { CookingPot, House, ListChecks, LogOut, SlidersHorizontal } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { BrandMark } from "@/components/brand-mark"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

/**
 * DESIGN.md §6.9: Mi semana, Menú, Lista de compras and Ajustes del hogar. Through a
 * shared link (`base` /h/{token}) there is no Ajustes and no session to close.
 */
function navLinks(base: string, shared: boolean) {
  return [
    { href: base, label: "Mi semana", short: "Mi semana", icon: House },
    { href: `${base}/menu`, label: "Menú", short: "Menú", icon: CookingPot },
    { href: `${base}/list`, label: "Lista de compras", short: "Lista", icon: ListChecks },
    ...(shared ? [] : [{ href: "/settings", label: "Ajustes del hogar", short: "Ajustes", icon: SlidersHorizontal }]),
  ]
}

function SignOutButton({ className }: { className?: string }) {
  const router = useRouter()
  return (
    <Button
      variant="ghost"
      size="sm"
      className={className}
      onClick={async () => {
        await authClient.signOut()
        router.replace("/")
        router.refresh()
      }}
    >
      <LogOut aria-hidden />
      Cerrar sesión
    </Button>
  )
}

export function AppNav({ base = "/week", shared = false }: { base?: string; shared?: boolean }) {
  const pathname = usePathname()
  const LINKS = navLinks(base, shared)
  // The base is Mi semana only: its subpages belong to the other links.
  const isActive = (href: string) =>
    pathname === href ||
    (href !== base && pathname.startsWith(`${href}/`)) ||
    (href === base && pathname.startsWith(`${base}/meals/`))

  return (
    <>
      {/* Computer: sidebar */}
      <aside className="sticky top-0 hidden h-svh print:hidden w-60 shrink-0 flex-col justify-between border-r border-sidebar-border bg-sidebar p-4 md:flex">
        <div className="flex flex-col gap-8">
          <Link
            href={base}
            className="flex items-center gap-2.5 px-2 pt-2 font-display text-title text-sidebar-foreground"
          >
            <BrandMark />
            CeroSobra
          </Link>
          <nav aria-label="Principal">
            <ul className="flex flex-col gap-1">
              {LINKS.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={cn(
                      "flex h-11 items-center gap-3 rounded-md px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive(href)
                        ? "bg-sidebar-accent font-bold text-sidebar-accent-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent",
                    )}
                  >
                    <Icon className="size-5 stroke-[1.75]" aria-hidden />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-2">
          <ThemeSwitcher variant="group" />
          {shared ? (
            <p className="px-3 text-sm text-muted-foreground">Entraste con un enlace compartido</p>
          ) : (
            <SignOutButton className="justify-start" />
          )}
        </div>
      </aside>

      {/* Phone: top bar and bottom tabs */}
      <header className="sticky top-0 z-10 flex h-14 print:hidden items-center justify-between border-b border-border bg-background px-4 md:hidden">
        <Link href={base} className="flex items-center gap-2 font-display text-title">
          {/* The shared top bar carries more text: below 400 px the icon would break it in two lines. */}
          <BrandMark className={shared ? "hidden min-[400px]:flex" : undefined} />
          CeroSobra
        </Link>
        <div className="flex items-center gap-1">
          <ThemeSwitcher variant="menu" />
          {shared ? (
            <p className="text-sm text-muted-foreground">
              enlace compartido ·{" "}
              <Link href="/" className="font-bold text-secondary-foreground underline underline-offset-4">
                Salir
              </Link>
            </p>
          ) : (
            <SignOutButton />
          )}
        </div>
      </header>
      <nav
        aria-label="Principal"
        className="fixed inset-x-0 bottom-0 z-10 flex h-16 print:hidden border-t border-border bg-background md:hidden"
      >
        {LINKS.map(({ href, short, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={cn(
              "flex flex-1 flex-col items-center justify-center gap-0.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive(href) ? "font-bold text-secondary-foreground" : "text-muted-foreground",
            )}
          >
            <Icon className="size-5 stroke-[1.75]" aria-hidden />
            {short}
          </Link>
        ))}
      </nav>
    </>
  )
}
