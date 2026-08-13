'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const LINKS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'about', label: 'About Me' },
  { id: 'rules', label: 'Rules' },
  { id: 'sonaria', label: 'Sonaria' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
]

export function SiteNav() {
  const [active, setActive] = useState('welcome')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto mt-3 flex max-w-6xl items-center justify-between gap-4 rounded-full border border-border/60 bg-card/80 px-4 py-2 shadow-lg shadow-primary/10 backdrop-blur-md md:px-6">
        <a href="#welcome" className="flex items-center gap-2">
          <Image
            src="/images/mk-logo.png"
            alt="Logo MK de Mari Shino"
            width={52}
            height={40}
            className="h-9 w-auto"
            priority
          />
          <span className="sr-only">Início</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={cn(
                  'rounded-full px-3 py-1.5 text-sm font-semibold tracking-wide transition-colors',
                  active === link.id
                    ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/30'
                    : 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-secondary-foreground md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <ul className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl border border-border/60 bg-card/95 p-3 shadow-lg backdrop-blur-md md:hidden">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  'block rounded-2xl px-4 py-2 text-sm font-semibold transition-colors',
                  active === link.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
