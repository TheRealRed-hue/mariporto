import Image from 'next/image'
import { Sparkle, Butterfly } from './decorations'

export function HeroSection() {
  return (
    <section
      id="welcome"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28 pb-20"
    >
      {/* soft radial glow backdrop */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.9_0.08_330)_0%,transparent_65%)] opacity-70"
      />

      <div className="relative flex max-w-2xl flex-col items-center text-center">
        <div className="relative animate-float">
          <Image
            src="/images/mk-logo.png"
            alt="Logo MK de Mari Shino com borboleta"
            width={520}
            height={360}
            className="h-auto w-72 drop-shadow-[0_12px_40px_oklch(0.62_0.23_350/0.3)] sm:w-96"
            priority
          />
          <Sparkle
            size={28}
            className="absolute -right-2 top-6 animate-twinkle text-primary"
          />
          <Sparkle
            size={18}
            className="absolute left-0 top-2 animate-twinkle text-lavender"
          />
        </div>

        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-1.5 text-sm font-semibold text-primary backdrop-blur">
          <Butterfly size={18} />
          KZR&apos;studios · Graphic Design & Art
        </p>

        <h1 className="mt-6 text-balance font-serif text-5xl font-bold leading-tight text-plum text-glow sm:text-6xl">
          Mari{' '}
          <span className="text-primary">Shino</span>
        </h1>

        <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Graphic designer and character and creature artist. Welcome to my
          magical little portfolio corner! Hello :3
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#services"
            className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
          >
            View services
          </a>
          <a
            href="#gallery"
            className="rounded-full border border-primary/40 bg-card/70 px-6 py-3 text-sm font-bold text-primary backdrop-blur transition-colors hover:bg-secondary"
          >
            View artworks
          </a>
        </div>
      </div>
    </section>
  )
}
