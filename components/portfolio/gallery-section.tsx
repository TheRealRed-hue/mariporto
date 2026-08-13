'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionLabel } from './about-section'

type Artwork = {
  src: string
  title: string
  tag: string
}

const ARTWORKS: Artwork[] = [
  {
    src: '/images/art-characters.png',
    title: 'Character Group',
    tag: '3D avatars',
    portrait: true,
  },
  {
    src: '/images/art-mechdragon.png',
    title: 'Mecha Dragon',
    tag: 'Creature design',
  },
  {
    src: '/images/art-raptor.png',
    title: 'Raptor',
    tag: 'Creature design',
  },
  {
    src: '/images/art-sardiness.png',
    title: 'Sardiness!',
    tag: 'Illustration',
  },
]

export function GallerySection() {
  const [selected, setSelected] = useState<Artwork | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  return (
    <section id="gallery" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Gallery</SectionLabel>
        <Reveal delay={80}>
          <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Some artwork I created! Click a piece to view it larger.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {ARTWORKS.map((art, i) => (
            <Reveal key={art.src + i} delay={i * 90}>
              <button
                type="button"
                onClick={() => setSelected(art)}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border/60 bg-card shadow-lg shadow-primary/5 transition-transform hover:-translate-y-1"
              >
                <Image
                  src={art.src || '/placeholder.svg'}
                  alt={`${art.title} — ${art.tag}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-plum/80 to-transparent p-3 text-left opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-sm font-bold text-primary-foreground">
                    {art.title}
                  </span>
                  <span className="text-xs text-primary-foreground/80">
                    {art.tag}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[60] grid place-items-center bg-plum/70 p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-4xl border border-border/60 bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-card/90 text-foreground shadow-md transition-colors hover:bg-secondary"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-square w-full bg-secondary">
              <Image
                src={selected.src || '/placeholder.svg'}
                alt={`${selected.title} — ${selected.tag}`}
                fill
                sizes="512px"
                className="object-contain"
              />
            </div>
            <div className="p-5">
              <p className="font-serif text-xl font-bold text-plum">
                {selected.title}
              </p>
              <p className="text-sm text-muted-foreground">{selected.tag}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
