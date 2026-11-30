import { UtensilsCrossed } from "lucide-react"

import { slotLabel } from "@/lib/format"
import type { Slot } from "@/lib/types"

const MAX_SHOWN = 3

/** DESIGN.md §6.4: the meal a product is for. The only green tag in the app. */
export function DestinationTag({ slot }: { slot: Slot }) {
  return (
    <li className="flex h-6 items-center gap-1 rounded-sm bg-destino-soft px-2 text-sm font-bold text-destino">
      <UtensilsCrossed className="size-4 stroke-[1.75]" aria-hidden />
      {slotLabel(slot)}
    </li>
  )
}

/** Up to 3 destination tags and "+N más" (DESIGN.md §6.3). */
export function DestinationTags({ slots }: { slots: Slot[] }) {
  const shown = slots.slice(0, MAX_SHOWN)
  const rest = slots.length - shown.length
  return (
    <ul className="flex flex-wrap items-center gap-1" aria-label="Para qué comidas es">
      {shown.map((slot) => (
        <DestinationTag key={`${slot.date}-${slot.meal}`} slot={slot} />
      ))}
      {rest > 0 && (
        <li className="text-sm text-muted-foreground" title={slots.slice(MAX_SHOWN).map(slotLabel).join(", ")}>
          +{rest} más
        </li>
      )}
    </ul>
  )
}
