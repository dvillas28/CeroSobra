import { UtensilsCrossed } from "lucide-react"

import { cn } from "@/lib/utils"

/** DESIGN.md §4 Favicon: the tab icon next to the name, with the destino tokens so it follows the theme. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("flex size-7 shrink-0 items-center justify-center rounded-md bg-destino-soft text-destino", className)}
    >
      <UtensilsCrossed className="size-[18px] stroke-[2.25]" />
    </span>
  )
}
