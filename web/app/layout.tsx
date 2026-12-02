import type { Metadata } from "next"
import { Atkinson_Hyperlegible_Next, Fraunces } from "next/font/google"

import "./globals.css"
import { PwaInstallProvider } from "@/components/pwa-install-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

// DESIGN.md §3: Fraunces para títulos y platos, Atkinson para todo lo demás.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
})

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  // next/font no tiene sus métricas para ajustar el respaldo.
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
})

export const metadata: Metadata = {
  title: "CeroSobra",
  description: "Arma el menú de tu semana y compra solo lo que necesita.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es-CL"
      // next-themes sets the theme class on <html> before React hydrates.
      suppressHydrationWarning
      className={cn("antialiased", fraunces.variable, atkinson.variable)}
    >
      <body>
        {/* globals.css owns color-scheme, so printing stays light (DESIGN.md §2.5). */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          enableColorScheme={false}
          disableTransitionOnChange
        >
          <PwaInstallProvider>{children}</PwaInstallProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
