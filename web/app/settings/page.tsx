import { CalendarDays, Repeat, Users } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { MaxRepeatsForm } from "@/components/max-repeats-form"
import { buttonVariants } from "@/components/ui/button"
import { loadMaxRepeats, loadPeople } from "@/lib/db/queries/household"
import { formatFactor } from "@/lib/portion"
import { requireOwner } from "@/lib/session"

export const metadata: Metadata = { title: "Ajustes del hogar · CeroSobra" }

const SAVED: Record<string, string> = {
  people: "Guardaste las personas de tu casa.",
  routine: "Guardaste la rutina. Se usa al armar la semana siguiente.",
  repeats: "Guardaste el máximo de repeticiones.",
}

function Section({ icon: Icon, title, children }: { icon: typeof Users; title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:p-6">
      <h2 className="flex items-center gap-2 text-title">
        <Icon className="size-6 stroke-[1.75]" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  )
}

export default async function Page(props: PageProps<"/settings">) {
  const { saved } = await props.searchParams
  const { householdId } = await requireOwner()
  const [people, maxRepeats] = await Promise.all([loadPeople(householdId), loadMaxRepeats(householdId)])
  const confirmation = typeof saved === "string" ? SAVED[saved] : undefined

  return (
    <main className="flex max-w-[720px] flex-col gap-6">
      <h1 className="text-display">Ajustes del hogar</h1>
      {confirmation && (
        <p role="status" className="text-body-lg text-secondary-foreground">
          {confirmation}
        </p>
      )}

      <Section icon={Users} title="Personas">
        <ul className="flex flex-col gap-1 text-base">
          {people.map((p) => (
            <li key={p.personId}>
              <span className="font-bold">{p.alias}</span>
              <span className="text-muted-foreground"> · porción {formatFactor(p.factor)}</span>
            </li>
          ))}
        </ul>
        <Link href="/settings/people" className={buttonVariants({ variant: "outline", className: "w-full sm:w-fit" })}>
          Editar personas
        </Link>
      </Section>

      <Section icon={CalendarDays} title="Rutina">
        <p className="text-base text-muted-foreground">
          Quién come en casa cada día y cuánto tiempo tienen para cocinar. Los cambios se usan al armar la semana
          siguiente.
        </p>
        <Link href="/settings/routine" className={buttonVariants({ variant: "outline", className: "w-full sm:w-fit" })}>
          Editar rutina
        </Link>
      </Section>

      <Section icon={Repeat} title="Mismo plato">
        <MaxRepeatsForm initial={maxRepeats} />
      </Section>
    </main>
  )
}
