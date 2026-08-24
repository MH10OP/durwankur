'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

type Photo = { src: string; alt: string }

const categories: { id: string; label: string; photos: Photo[] }[] = [
  {
    id: 'hall',
    label: 'Main Hall',
    photos: [
      { src: '/gallery/empty-hall.png', alt: 'Spacious main hall with tiled flooring and red pillars' },
      { src: '/gallery/entrance.png', alt: 'Decorated entrance with pastel drapes and floral arch' },
      { src: '/gallery/veranda.png', alt: 'Open covered veranda overlooking the road' },
      { src: '/gallery-main-hall.png', alt: 'Banquet hall arranged for a celebration' },
    ],
  },
  {
    id: 'stage',
    label: 'Stage Decor',
    photos: [
      { src: '/gallery/wedding-stage.png', alt: 'Wedding stage with floral backdrop and ornate throne chairs' },
      { src: '/gallery/wedding-mandap.png', alt: 'Traditional red and white wedding mandap with floral cradle' },
      { src: '/gallery/floral-swing.png', alt: 'Crescent-moon floral swing beside a colorful flower wall' },
      { src: '/gallery-stage-decor.png', alt: 'Marigold-decorated stage with warm lighting' },
    ],
  },
  {
    id: 'dining',
    label: 'Dining',
    photos: [
      { src: '/gallery/dining-purple.png', alt: 'Round-table dining with white chair covers and purple sashes' },
      { src: '/gallery-dining.png', alt: 'Buffet catering setup with traditional serving dishes' },
    ],
  },
  {
    id: 'events',
    label: 'Birthdays & Events',
    photos: [
      { src: '/gallery/birthday-princess.png', alt: 'Princess-theme first birthday setup with balloon arches' },
      { src: '/gallery/birthday-balloon.png', alt: 'Birthday stage with balloon pillars and pink lighting' },
    ],
  },
]

export function Gallery() {
  const [active, setActive] = useState(categories[0].id)
  const [lightbox, setLightbox] = useState<number | null>(null)

  const current = categories.find((c) => c.id === active) ?? categories[0]
  const photos = current.photos

  const close = useCallback(() => setLightbox(null), [])
  const next = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length],
  )
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    [photos.length],
  )

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, close, next, prev])

  return (
    <section id="gallery" className="scroll-mt-20 bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Gallery
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl text-foreground sm:text-4xl">
            Take a look around the venue
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Browse real setups from weddings, ceremonies, and celebrations held
            at Durwankur Bhavan. Tap any photo to enlarge.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={
                active === cat.id
                  ? 'rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground'
                  : 'rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-gold hover:text-primary'
              }
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Enlarge photo: ${photo.alt}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Image
                src={photo.src || '/placeholder.svg'}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <span className="pointer-events-none absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/10" />
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/95 backdrop-blur-sm p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25"
          >
            <X className="h-6 w-6" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  prev()
                }}
                aria-label="Previous photo"
                className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  next()
                }}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/15 text-background transition-colors hover:bg-background/25"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <figure
            className="relative flex max-h-[85vh] w-full max-w-4xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={photos[lightbox].src || '/placeholder.svg'}
                alt={photos[lightbox].alt}
                fill
                className="rounded-lg object-contain"
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-background/80">
              {photos[lightbox].alt} · {lightbox + 1} / {photos.length}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
