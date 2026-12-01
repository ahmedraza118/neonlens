'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/config'
import type { GalleryItem } from '@/lib/gallery'
import { cn } from '@/lib/utils'

const PlayIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}>
    <path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
  </svg>
)

const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6'} />
  </svg>
)

/**
 * Photo and video gallery: even tiles of one shape (portrait and landscape photos look equally
 * tidy), a "show more" button instead of an endless page, and a full-screen viewer with arrows,
 * swipe and keyboard. Videos load nothing until opened, so a gallery stays light on phones.
 */
export function Gallery({ items, initial = 12, step = 12, className }: { items: GalleryItem[]; initial?: number; step?: number; className?: string }) {
  const { t } = useI18n()
  const [shown, setShown] = useState(initial)
  const [open, setOpen] = useState<number | null>(null)
  const visible = items.slice(0, shown)
  const remaining = items.length - visible.length

  if (items.length === 0) return null
  return (
    <div className={className}>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={cn(
                'group relative block aspect-[4/5] w-full overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:rounded-2xl',
                // Videos sit on a dark tile, so one without a poster still reads clearly as a film.
                item.kind === 'video' ? 'bg-gradient-to-br from-neutral-800 to-neutral-950' : 'bg-surface-2',
              )}
              aria-label={fmt(item.kind === 'video' ? t.gallery.openVideo : t.gallery.openPhoto, { n: i + 1, alt: item.alt })}
            >
              {item.kind === 'image' && item.tile ? (
                <Image
                  src={item.tile.url}
                  alt={item.alt}
                  fill
                  quality={75}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  placeholder={item.blur ? 'blur' : 'empty'}
                  blurDataURL={item.blur ?? undefined}
                  style={item.focus ? { objectPosition: item.focus } : undefined}
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              ) : item.poster ? (
                <Image src={item.poster} alt={item.alt} fill quality={75} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
              ) : item.video ? (
                // No poster: the first frame only (preload="metadata" fetches a few hundred KB, not the film).
                <video src={`${item.video}#t=0.1`} preload="metadata" muted playsInline aria-hidden className="absolute inset-0 h-full w-full object-cover" />
              ) : null}
              {item.kind === 'video' && (
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/15 transition group-hover:bg-black/25">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-fg shadow-lg">
                    <PlayIcon className="ml-0.5 h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-black/40 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-white uppercase">{t.gallery.video}</span>
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {remaining > 0 && (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + step)} className="btn-ghost">
            {fmt(t.gallery.showMore, { n: Math.min(step, remaining) })}
          </button>
        </div>
      )}
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  )
}

function Lightbox({ items, index, onIndex, onClose }: { items: GalleryItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const { t } = useI18n()
  const item = items[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const go = useCallback((delta: number) => onIndex((index + delta + items.length) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  // Warm the next photo so arrowing through feels instant.
  const next = items[(index + 1) % items.length]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={fmt(t.gallery.counter, { i: index + 1, n: items.length })}
      className="fixed inset-0 z-[70] flex flex-col bg-black text-white"
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const start = touchX.current
        const end = e.changedTouches[0]?.clientX
        touchX.current = null
        if (start == null || end == null || Math.abs(end - start) < 50 || items.length < 2) return
        go(end < start ? 1 : -1)
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2 sm:px-6">
        <p className="text-sm text-white/70 tabular-nums">{fmt(t.gallery.counter, { i: index + 1, n: items.length })}</p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20"
        >
          ×
        </button>
      </div>

      <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {item.kind === 'image' && item.full ? (
          <Image
            key={item.id}
            src={item.full.url}
            alt={item.alt}
            fill
            quality={85}
            sizes="100vw"
            priority
            // A blurred preview appears at once while the full photo loads.
            placeholder={item.blur ? 'blur' : 'empty'}
            blurDataURL={item.blur ?? undefined}
            className="object-contain px-2 sm:px-16"
          />
        ) : item.video ? (
          <video
            key={item.id}
            src={item.video}
            poster={item.poster ?? undefined}
            controls
            autoPlay
            playsInline
            preload="auto"
            className="absolute inset-0 m-auto max-h-full max-w-full px-2 sm:px-16"
          />
        ) : null}

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.gallery.prev}
              className="absolute top-1/2 left-2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 sm:flex"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.gallery.next}
              className="absolute top-1/2 right-2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 sm:flex"
            >
              <Chevron dir="right" />
            </button>
          </>
        )}
      </div>

      <div className="flex min-h-16 items-center justify-between gap-4 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
        <p className={cn('line-clamp-2 text-sm text-white/80', !(item.caption || item.alt) && 'invisible')}>{item.caption || item.alt}</p>
        {items.length > 1 && (
          <div className="flex shrink-0 gap-2 sm:hidden">
            <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
              <Chevron dir="left" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
              <Chevron dir="right" />
            </button>
          </div>
        )}
      </div>

      {next.kind === 'image' && next.full && next.id !== item.id && (
        <Image src={next.full.url} alt="" width={16} height={16} quality={85} sizes="100vw" className="pointer-events-none absolute h-0 w-0 opacity-0" aria-hidden />
      )}
    </div>
  )
}
