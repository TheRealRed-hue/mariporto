import { Reveal } from './reveal'
import { Sparkle } from './decorations'

const FACTS = [
  { label: 'Names', value: 'Mari or Shino' },
  { label: 'Pronouns', value: 'She / her' },
  { label: 'Nationality', value: 'Brazilian' },
  { label: 'Languages', value: 'Portuguese & English' },
  { label: 'Studio', value: "KZR'studios" },
  { label: 'About', value: 'Level 1 autistic (PwD) · university student' },
]

export function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel>About Me</SectionLabel>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="rounded-4xl border border-border/60 bg-card/80 p-8 shadow-xl shadow-primary/5 backdrop-blur">
            <p className="font-serif text-2xl text-plum">Hello :3</p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              You can call me <strong className="text-foreground">Mari</strong> or{' '}
              <strong className="text-foreground">Shino</strong>! I&apos;m a
              Brazilian artist working for{' '}
              <strong className="text-foreground">KZR&apos;studios</strong>. I&apos;m
              a PwD person (level 1 autistic) and still studying at university —
              but I&apos;m fully capable of doing a great service for you!
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              <strong className="text-foreground">What I do?</strong> I make
              graphic design — icons, logos, menus and cards — and I also design
              characters and creatures. I create all of this in{' '}
              <strong className="text-foreground">Canva</strong> and{' '}
              <strong className="text-foreground">Ibis Paint</strong>!
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="grid gap-3">
              {FACTS.map((fact) => (
                <li
                  key={fact.label}
                  className="flex items-start gap-3 rounded-3xl border border-border/60 bg-card/60 p-4 backdrop-blur transition-colors hover:border-primary/40"
                >
                  <Sparkle size={16} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">
                      {fact.label}
                    </p>
                    <p className="text-sm text-foreground">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className="flex items-center gap-3">
      <span className="h-px w-8 bg-primary/50" />
      <h2 className="font-serif text-3xl font-bold text-plum sm:text-4xl">
        {children}
      </h2>
      <Sparkle size={20} className="text-primary animate-twinkle" />
    </Reveal>
  )
}
