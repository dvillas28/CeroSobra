import { Check } from "lucide-react"
import Link from "next/link"
import { Fragment } from "react"

import { cn } from "@/lib/utils"

export type Step = { label: string; href: string }

/** The three steps of building the week's purchase. */
export const BUILD_STEPS: Step[] = [
  { label: "Menú", href: "/week/menu" },
  { label: "Lista de compras", href: "/week/list" },
  { label: "Carrito en Jumbo", href: "/week/cart" },
]

/**
 * DESIGN.md §6.7. Done steps link back; on a phone only the current step's
 * name is shown.
 */
export function StepsIndicator({ steps, current }: { steps: Step[]; current: number }) {
  return (
    <nav aria-label="Pasos">
      <ol className="flex items-center gap-2">
        {steps.map((step, i) => {
          const done = i < current
          const active = i === current
          return (
            <Fragment key={step.href}>
              {i > 0 && (
                <li
                  aria-hidden
                  className={cn("h-0.5 w-6 shrink-0 sm:w-8", i <= current ? "bg-primary" : "bg-border")}
                />
              )}
              <li className="flex items-center gap-2" aria-current={active ? "step" : undefined}>
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold tabular-nums",
                    active && "border-primary bg-primary text-primary-foreground",
                    done && "border-primary text-secondary-foreground",
                    !active && !done && "border-input text-muted-foreground",
                  )}
                >
                  {done ? <Check className="size-4 stroke-[2.5]" aria-hidden /> : i + 1}
                </span>
                {done ? (
                  <Link
                    href={step.href}
                    className="sr-only text-base text-secondary-foreground underline underline-offset-4 sm:not-sr-only"
                  >
                    {step.label}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      "text-base",
                      active ? "font-bold text-foreground" : "sr-only text-muted-foreground sm:not-sr-only",
                    )}
                  >
                    {step.label}
                  </span>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
