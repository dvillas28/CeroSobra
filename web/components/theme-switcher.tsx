"use client"

import { Monitor, Moon, Sun, SunMoon } from "lucide-react"
import { useTheme } from "next-themes"
import { useId, useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/**
 * DESIGN.md §6.9: theme switcher. A group of three icons in the sidebar,
 * a single icon button with a menu in the phone top bar.
 */
const OPTIONS = [
  { value: "system", label: "Sistema", icon: Monitor },
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Oscuro", icon: Moon },
] as const

const noop = () => () => {}

/** The chosen theme is only known in the browser: render nothing as chosen on the server. */
function useMounted() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}

export function ThemeSwitcher({ variant }: { variant: "group" | "menu" }) {
  const { theme, setTheme } = useTheme()
  const mounted = useMounted()
  const labelId = useId()
  const current = mounted ? theme : undefined

  if (variant === "group") {
    return (
      <div className="flex items-center justify-between gap-2 px-3">
        <span id={labelId} className="text-sm text-muted-foreground">
          Tema
        </span>
        <ToggleGroup
          aria-labelledby={labelId}
          spacing={0}
          value={current ? [current] : []}
          onValueChange={(values) => {
            // A pressed option stays pressed: one theme is always chosen.
            if (values[0]) setTheme(values[0])
          }}
        >
          {OPTIONS.map(({ value, label, icon: Icon }) => (
            <ToggleGroupItem
              key={value}
              value={value}
              aria-label={label}
              title={label}
              className="size-11 text-sidebar-foreground hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-sidebar-accent aria-pressed:text-sidebar-accent-foreground aria-pressed:ring-1 aria-pressed:ring-primary aria-pressed:ring-inset"
            >
              <Icon className="size-5 stroke-[1.75]" aria-hidden />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    )
  }

  const CurrentIcon = OPTIONS.find((option) => option.value === current)?.icon ?? SunMoon
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Cambiar tema" />}>
        <CurrentIcon aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuRadioGroup value={current ?? ""} onValueChange={(value) => setTheme(value as string)}>
          {OPTIONS.map(({ value, label, icon: Icon }) => (
            <DropdownMenuRadioItem key={value} value={value} className="h-11 gap-3 pr-8 pl-3 text-base">
              <Icon className="size-5 stroke-[1.75]" aria-hidden />
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
