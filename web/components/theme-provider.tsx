"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"

/** DESIGN.md §2.5: puts the `dark` class on <html>, follows the system by default. */
export function ThemeProvider(props: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props} />
}
