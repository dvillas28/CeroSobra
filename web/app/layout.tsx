import type { Metadata } from "next"
import { Atkinson_Hyperlegible_Next, Fraunces } from "next/font/google"

import "./globals.css"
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
      className={cn("antialiased", fraunces.variable, atkinson.variable)}
    >
      <body>{children}</body>
    </html>
  )
}
