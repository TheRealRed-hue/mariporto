import { Reveal } from './reveal'
import { SectionLabel } from './about-section'
import { Butterfly } from './decorations'

const SERVICES = [
  { title: 'Trait hunt', note: 'Hunting specific traits for you' },
  {
    title: 'Nest mut hunt',
    note: 'No CC mut or expensive muts from plushies',
  },
  { title: 'Skins', note: 'What I do the least, but still available' },
  { title: 'Graphic design & etc', note: 'Same design services apply here too' },
]

const NOTES = [
  'NYP — name your price',
  "I'll let you know how much time I'll need",
  "If anything happens during the service, you'll be notified",
  'Accepting only mush for these services, and sometimes slots & etc',
]

export function SonariaSection() {
  return (
    <section
      id="sonaria"
      className="relative overflow-hidden px-6 py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,oklch(0.9_0.07_320)_0%,transparent_45%)] opacity-60"
      />
      <div className="mx-auto max-w-5xl">
        <SectionLabel>Sonaria</SectionLabel>
        <Reveal delay={80}>
          <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Some services I do in{' '}
            <strong className="text-foreground">Sonaria</strong>. I can and have
            the right to refuse any service if you break the rules.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delay={i * 90}
              className="group flex items-start gap-4 rounded-3xl border border-border/60 bg-card/80 p-6 backdrop-blur transition-transform hover:-translate-y-1"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary transition-transform group-hover:animate-flutter">
                <Butterfly size={26} />
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-plum">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {service.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-8 rounded-4xl border border-primary/25 bg-card/70 p-6 backdrop-blur">
          <h3 className="font-serif text-lg font-bold text-plum">
            About these services
          </h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {NOTES.map((note) => (
              <li
                key={note}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {note}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
