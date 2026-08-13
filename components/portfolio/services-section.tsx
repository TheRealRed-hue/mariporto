import { Reveal } from './reveal'
import { SectionLabel } from './about-section'
import { Sparkle } from './decorations'

const SERVICES = [
  {
    title: 'Character Design',
    desc: 'Full body and half-body characters, made with love.',
    prices: ['Full body — $40 USD', 'Half-body — $20 USD'],
    featured: true,
  },
  {
    title: 'Creature Design',
    desc: 'Original creatures and beings, your vision brought to life.',
    prices: ['$5 – $10 USD', 'or 200 – 400 robux'],
    featured: false,
  },
  {
    title: 'Icons, Logos & Cards',
    desc: 'Clean, cute graphic design pieces for your profile or server.',
    prices: ['$5 USD', 'or 100 robux'],
    featured: false,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel>Services</SectionLabel>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delay={i * 110}
              className={
                service.featured
                  ? 'relative flex flex-col rounded-4xl border-2 border-primary bg-primary p-7 text-primary-foreground shadow-xl shadow-primary/30'
                  : 'relative flex flex-col rounded-4xl border border-border/60 bg-card/80 p-7 backdrop-blur transition-transform hover:-translate-y-1'
              }
            >
              {service.featured && (
                <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-primary-foreground/20 px-3 py-1 text-xs font-bold">
                  <Sparkle size={12} className="text-primary-foreground" />
                  Popular
                </span>
              )}
              <h3
                className={
                  service.featured
                    ? 'font-serif text-2xl font-bold'
                    : 'font-serif text-2xl font-bold text-plum'
                }
              >
                {service.title}
              </h3>
              <p
                className={
                  service.featured
                    ? 'mt-2 text-sm leading-relaxed text-primary-foreground/85'
                    : 'mt-2 text-sm leading-relaxed text-muted-foreground'
                }
              >
                {service.desc}
              </p>
              <ul className="mt-5 grid gap-1.5">
                {service.prices.map((price) => (
                  <li
                    key={price}
                    className={
                      service.featured
                        ? 'text-lg font-bold'
                        : 'text-lg font-bold text-primary'
                    }
                  >
                    {price}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-8 flex items-center justify-center gap-3 rounded-4xl border border-border/60 bg-secondary/50 p-6 text-center">
          <Sparkle size={18} className="shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-secondary-foreground">
            The money earned from all these works/arts will be used for my
            studies and related expenses :3
          </p>
        </Reveal>
      </div>
    </section>
  )
}
