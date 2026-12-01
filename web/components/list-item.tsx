"use client"

import { Check, House, PackageOpen } from "lucide-react"
import { useOptimistic, useState, useTransition } from "react"

import { toggleAlreadyHave } from "@/app/week/list/actions"
import { DestinationTags } from "@/components/destination-tag"
import { Checkbox } from "@/components/ui/checkbox"
import { formatAmount, formatPackage } from "@/lib/format"
import type { ListItem as Item } from "@/lib/shopping-list"
import { cn } from "@/lib/utils"

/** DESIGN.md §6.3. `pending` rows belong to a carried meal: already at home, no checkbox. */
export function ListItem({
  item,
  weekId,
  canMarkHave,
  token,
  pending = false,
}: {
  item: Item
  weekId: string
  canMarkHave: boolean
  /** The shared link, when the list is seen through one. */
  token?: string
  pending?: boolean
}) {
  const [checked, setChecked] = useOptimistic(item.alreadyHave)
  const [, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const id = `have-${item.code}`
  const inHome = pending || (!checked && item.packages === 0)
  const muted = checked || inHome

  function toggle(value: boolean) {
    startTransition(async () => {
      setChecked(value)
      const result = await toggleAlreadyHave(weekId, item.code, value, token)
      setError(result?.error ?? null)
    })
  }

  return (
    <li className={cn("flex gap-3 rounded-md px-2 py-3", muted && "bg-muted")}>
      <div className="flex size-11 shrink-0 items-start justify-center pt-0.5">
        {!pending && (
          <Checkbox
            id={id}
            checked={checked}
            disabled={!canMarkHave}
            onCheckedChange={(value) => toggle(value === true)}
            aria-label={`Ya lo tengo: ${item.entry.ingredient}`}
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <label htmlFor={pending ? undefined : id} className="text-base">
            <span className="font-bold">{item.entry.ingredient}</span>
            <span className="text-muted-foreground"> · {formatPackage(item.entry)}</span>
            {item.entry.staple && (
              <span className="ml-2 inline-flex rounded-sm border border-input px-2 py-0.5 align-middle text-sm text-muted-foreground">
                Básico
              </span>
            )}
          </label>
          {checked ? (
            <span className="flex shrink-0 items-center gap-1 text-sm font-bold">
              <Check className="size-4 stroke-[2]" aria-hidden />
              Ya lo tienes
            </span>
          ) : inHome ? (
            <span className="flex shrink-0 items-center gap-1 text-sm font-bold">
              <House className="size-4 stroke-[1.75]" aria-hidden />
              Ya está en casa
            </span>
          ) : (
            <span className="shrink-0 text-base font-bold tabular-nums" aria-label={item.packages === 1 ? "1 envase" : `${item.packages} envases`}>
              ×{item.packages}
            </span>
          )}
        </div>

        <DestinationTags slots={item.destinations} />

        {checked ? (
          <p className="text-sm text-muted-foreground">Ya lo tienes · no va al carrito</p>
        ) : pending ? (
          <p className="text-sm text-muted-foreground">Ya está en casa (plato pendiente)</p>
        ) : (
          Math.round(item.leftover) >= 1 && (
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <PackageOpen className="size-4 stroke-[1.75]" aria-hidden />
              Te sobrarán ~{formatAmount(item.leftover, item.entry.unit)}
            </p>
          )
        )}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </li>
  )
}
