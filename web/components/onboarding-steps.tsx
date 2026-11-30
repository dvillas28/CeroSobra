"use client"

import { usePathname } from "next/navigation"

import { StepsIndicator, type Step } from "@/components/steps-indicator"

const STEPS: Step[] = [
  { label: "Personas", href: "/onboarding/people" },
  { label: "Rutina", href: "/onboarding/routine" },
  { label: "Inicio de la semana", href: "/onboarding/start" },
]

export function OnboardingSteps() {
  const pathname = usePathname()
  const current = Math.max(0, STEPS.findIndex((s) => pathname.startsWith(s.href)))
  return <StepsIndicator steps={STEPS} current={current} />
}
