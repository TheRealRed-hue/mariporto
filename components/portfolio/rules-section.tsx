import { Reveal } from './reveal'
import { SectionLabel } from './about-section'
import { Ban, Check } from 'lucide-react'

const DONT = [
  'Be rude with me',
  'Ask for free services',
  'Ask for NSFW (+18) arts',
]

const PROMISE = [
  "I'll let you know how much time I'll need for the service",
  'Prices are discussed before I start the service',
  "If anything happens during the service, you'll be notified",
  "I'll send images of the work process",
]

export function RulesSection() {
  return (
    <section id="rules" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel>Rules</SectionLabel>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-4xl border border-primary/25 bg-card/80 p-8 shadow-xl shadow-primary/5 backdrop-blur">
            <h3 className="font-serif text-xl font-bold text-plum">
              What you can&apos;t do
            </h3>
            <ul className="mt-5 grid gap-3">
              {DONT.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-destructive/10 text-destructive">
                    <Ban className="h-4 w-4" />
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-secondary/60 p-4 text-sm leading-relaxed text-secondary-foreground">
              I can and have the right to refuse any service if you do anything
              listed above.
            </p>
          </Reveal>

          <Reveal delay={120} className="rounded-4xl border border-border/60 bg-card/80 p-8 shadow-xl shadow-primary/5 backdrop-blur">
            <h3 className="font-serif text-xl font-bold text-plum">
              About my services
            </h3>
            <ul className="mt-5 grid gap-3">
              {PROMISE.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
