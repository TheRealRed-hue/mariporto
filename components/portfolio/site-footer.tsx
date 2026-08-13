import Image from 'next/image'
import { Butterfly } from './decorations'

export function SiteFooter() {
  return (
    <footer className="relative px-6 pb-12 pt-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 rounded-4xl border border-border/60 bg-card/70 p-10 text-center backdrop-blur">
        <Image
          src="/images/mk-logo.png"
          alt="Logo MK de Mari Shino"
          width={180}
          height={130}
          className="h-16 w-auto animate-float"
        />
        <p className="flex items-center gap-2 font-serif text-lg text-plum">
          <Butterfly size={18} /> Mari · Shino
        </p>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thank you for visiting my little corner! For commissions and prices,
          reach out and let&apos;s create something magical together :3
        </p>
        <p className="text-xs text-muted-foreground/70">
          KZR&apos;studios · Made with love
        </p>
      </div>
    </footer>
  )
}
