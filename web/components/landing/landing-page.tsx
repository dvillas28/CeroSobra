import { CalendarClock, CookingPot, ExternalLink, ShoppingBasket, Users, type LucideIcon } from "lucide-react"
import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import { DestinationTags } from "@/components/destination-tag"
import { PaperCutout } from "@/components/landing/paper-cutout"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { buttonVariants } from "@/components/ui/button"
import { SAMPLE_CHICKEN_SLOTS } from "@/lib/landing"
import { cn } from "@/lib/utils"

/** DESIGN.md §6.11: icon block colors per step. */
const STEPS: { icon: LucideIcon; text: string; block: string }[] = [
  { icon: Users, text: "Cuéntanos quién come en casa", block: "bg-destino-soft text-destino" },
  { icon: CookingPot, text: "La IA arma tu menú", block: "bg-ingrediente-soft text-foreground" },
  { icon: ShoppingBasket, text: "Revisa la lista con destinos", block: "bg-destino-soft text-destino" },
  { icon: ExternalLink, text: "Abre tu carrito en Jumbo", block: "bg-muted text-foreground" },
]

const SECTION = "border-t border-border pt-12"

/** Public home page for visitors without a session (DESIGN.md §6.11, textos-interfaz.md §0). */
export function LandingPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-4 py-8 md:px-8 md:py-12">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-display text-xl font-semibold">CeroSobra</span>
        </div>
        <ThemeSwitcher variant="menu" />
      </header>

      <section className="grid items-center gap-12 overflow-x-clip py-2 md:grid-cols-2 md:gap-8">
        <div className="flex max-w-[65ch] flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-display">Que nada de lo que compres quede sin usar</h1>
            <p className="text-body-lg text-muted-foreground">
              Arma el menú de tu semana y compra solo lo que necesita. Cada producto de la lista sabe
              para qué comida es.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/sign-up" className={cn(buttonVariants(), "self-start")}>
              Crear cuenta
            </Link>
            <p className="text-base">
              Ya tengo cuenta:{" "}
              <Link href="/sign-in" className="font-bold text-secondary-foreground underline underline-offset-4">
                Iniciar sesión
              </Link>
            </p>
          </div>
        </div>

        <p className="sr-only">
          Ejemplo: el menú del martes, la pechuga de pollo que se compra para el almuerzo del martes y la
          cena del jueves, y 15 productos listos para tu carrito en Jumbo.
        </p>
        <div aria-hidden className="flex flex-col px-2 py-4 md:px-6 md:py-6">
          <PaperCutout tilt="left" align="start" className="w-[78%] max-w-80">
            <p className="text-dish">Martes</p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              <dt className="text-sm font-bold text-muted-foreground">Almuerzo</dt>
              <dd>Cazuela de pollo</dd>
              <dt className="text-sm font-bold text-muted-foreground">Cena</dt>
              <dd>Tortilla de acelga</dd>
            </dl>
          </PaperCutout>
          <PaperCutout tilt="right" align="end" className="-mt-3 w-[84%] max-w-96">
            <p className="font-bold">Pechuga de pollo · 1 kg</p>
            <div className="mt-2">
              <DestinationTags slots={SAMPLE_CHICKEN_SLOTS} />
            </div>
          </PaperCutout>
          <PaperCutout tilt="slight" align="start" className="-mt-3 ml-[6%] w-[72%] max-w-80">
            <p>
              <span className="font-bold">15 productos</span> listos para tu carrito en Jumbo
            </p>
          </PaperCutout>
        </div>
      </section>

      <section aria-labelledby="landing-steps" className={SECTION}>
        <h2 id="landing-steps" className="sr-only">
          Cómo se usa
        </h2>
        <ol className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">
          {STEPS.map(({ icon: Icon, text, block }, index) => (
            <li key={text} className="flex flex-col gap-1">
              <span aria-hidden className={cn("mb-3 flex size-14 items-center justify-center rounded-lg", block)}>
                <Icon className="size-7 stroke-[1.75]" />
              </span>
              <span className="text-sm font-bold text-muted-foreground">Paso {index + 1}</span>
              <span className="text-base font-bold">{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={cn(SECTION, "grid items-center gap-8 overflow-x-clip md:grid-cols-2")}>
        <div aria-hidden className="order-last flex px-3 py-4 md:order-first md:px-6 md:py-6">
          <PaperCutout tilt="slight" className="w-[88%] max-w-96">
            <p className="text-sm text-muted-foreground">Miércoles · Almuerzo</p>
            <p className="mt-1 flex items-start gap-2">
              <CalendarClock className="mt-0.5 size-5 shrink-0 stroke-[1.75] text-pendiente-foreground" />
              <span>
                <span className="font-bold">Comí afuera.</span> Las lentejas pasan al jueves.
              </span>
            </p>
          </PaperCutout>
        </div>
        <div className="flex max-w-[65ch] flex-col gap-3">
          <h2 className="text-title">Si cambian los planes, nada se pierde</h2>
          <p className="text-muted-foreground">
            Marca &quot;Comí afuera&quot; y el plato se corre a otro día. Comparte la semana con tu casa con un
            enlace.
          </p>
        </div>
      </section>
    </main>
  )
}
