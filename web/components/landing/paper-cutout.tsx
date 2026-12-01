import { cn } from "@/lib/utils"

const TILTS = {
  left: "-rotate-[1.5deg] md:-rotate-3",
  right: "rotate-1 md:rotate-2",
  slight: "-rotate-[0.5deg] md:-rotate-1",
} as const

/**
 * DESIGN.md §6.11: a piece of the app "taped" on the table. Decorative only;
 * the container that groups the cutouts sets aria-hidden.
 */
export function PaperCutout({
  tilt,
  align,
  className,
  children,
}: {
  tilt: keyof typeof TILTS
  align?: "start" | "end"
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "relative rounded-lg border border-border bg-card p-4 text-card-foreground shadow-float",
        TILTS[tilt],
        align === "start" && "self-start",
        align === "end" && "self-end",
        className
      )}
    >
      <span className="absolute -top-[7px] left-1/2 h-3.5 w-11 -translate-x-1/2 rounded-[2px] bg-ingrediente-soft" />
      {children}
    </div>
  )
}
