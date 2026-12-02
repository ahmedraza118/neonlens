'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/config'
import { cn } from '@/lib/utils'
import type { Media as MediaDoc } from '@/payload-types'

import { Media } from './Media'

const FADE_MS = 1000

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const subscribeVisibility = (cb: () => void) => {
  document.addEventListener('visibilitychange', cb)
  return () => document.removeEventListener('visibilitychange', cb)
}

/**
 * Page-header photo that crossfades through a set of photos (a service's gallery sections) on its
 * own. Pauses on hover/focus, in background tabs and with the pause button; never autoplays for
 * reduced-motion visitors. Only the shown photo and the next one are downloaded.
 */
export function HeroSlideshow({ photos, intervalSeconds = 5, className }: { photos: MediaDoc[]; intervalSeconds?: number; className?: string }) {
  const { t } = useI18n()
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const reducedMotion = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => true)
  const hidden = useSyncExternalStore(subscribeVisibility, () => document.hidden, () => false)
  const count = photos.length
  const playing = count > 1 && !reducedMotion && !userPaused && !hovering && !hidden

  const [seen, setSeen] = useState<Set<number>>(() => new Set([0, 1]))
  const next = (index + 1) % Math.max(count, 1)
  if (!seen.has(index) || !seen.has(next)) setSeen(new Set([...seen, index, next]))

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), intervalSeconds * 1000)
    return () => window.clearTimeout(timer)
  }, [playing, index, count, intervalSeconds])

  if (count === 0) return null
  const current = photos[index]
  const label = current.title || null

  return (
    <div
      aria-roledescription="carousel"
      aria-label={t.gallery.sections}
      className={cn('group relative overflow-hidden rounded-2xl bg-surface-2', className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovering(false)
      }}
    >
      {photos.map((photo, i) => {
        const active = i === index
        return (
          <div
            key={photo.id}
            aria-hidden={!active}
            className="absolute inset-0"
            style={{ opacity: active ? 1 : 0, transition: `opacity ${FADE_MS}ms ease-in-out` }}
          >
            <div
              className="absolute inset-0"
              style={{
                transform: active && !reducedMotion ? 'scale(1)' : 'scale(1.05)',
                transition: active ? `transform ${intervalSeconds + 1.5}s ease-out` : `transform 0s linear ${FADE_MS}ms`,
              }}
            >
              {seen.has(i) && (
                <Media media={photo} fill priority={i === 0} quality={80} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              )}
            </div>
          </div>
        )
      })}

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent px-4 pt-12 pb-3 text-white">
          <p className="min-w-0 truncate text-sm font-medium" aria-live={playing ? 'off' : 'polite'}>
            {label}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <span className="text-xs tabular-nums text-white/80">{fmt(t.hero.slideOf, { n: index + 1, total: count })}</span>
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? t.hero.play : t.hero.pause}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"
              >
                {userPaused ? (
                  <svg viewBox="0 0 24 24" aria-hidden className="ml-0.5 h-4 w-4"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + count) % count)}
              aria-label={t.hero.prev}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % count)}
              aria-label={t.hero.next}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
