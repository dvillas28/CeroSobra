import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import { OnboardingSteps } from "@/components/onboarding-steps"

// DESIGN.md §6.9: first use has no app navigation; the wizard is 640 px wide (§4).
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[640px] flex-col gap-8 px-4 py-8 md:px-0 md:py-12 has-[[data-wide]]:max-w-[960px] md:has-[[data-wide]]:px-8">
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <Link href="/" className="flex w-fit items-center gap-2.5 font-display text-title text-foreground">
            <BrandMark />
            CeroSobra
          </Link>
          <p className="text-base text-muted-foreground">
            Configura tu hogar una vez: después solo armas la semana
          </p>
        </div>
        <OnboardingSteps />
      </header>
      {children}
    </div>
  )
}
