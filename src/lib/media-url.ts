import type { Media } from '@/payload-types'

import { absoluteUrl } from './utils'

/**
 * Public base URL of the media storage, set in next.config.ts: the R2 custom domain
 * (NEXT_PUBLIC_MEDIA_BASE_URL, e.g. https://media.lumenza.ro) or the Vercel Blob store
 * (https://<store>.public.blob.vercel-storage.com). Empty locally without either: URLs then fall
 * back to Payload's own /api/media/file route.
 */
const BLOB_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE_URL || ''

type StoredFile = Pick<Media, 'url' | 'filename' | 'prefix' | '_objectKey'>

/**
 * Direct Blob CDN URL of a public media file (the original, or one of its resized versions).
 *
 * Why: /api/media/file/* runs a server function and a Blob lookup on every request and is never
 * cached by the CDN, which used up the free plan's origin transfer and Blob operations. The Blob
 * CDN serves the same file with a one-year cache. Private client photos never use this.
 */
export function mediaFileUrl(media: StoredFile | null | undefined, filename?: string | null, fallback?: string | null): string | undefined {
  // Without a resized filename, the fallback is the original's own URL.
  const payloadUrl = fallback ?? (filename ? undefined : media?.url) ?? undefined
  if (!media) return payloadUrl
  const name = filename ?? media.filename
  if (!BLOB_BASE || !name) return payloadUrl
  const key = [media.prefix, media._objectKey].filter(Boolean).join('/')
  return `${BLOB_BASE}/${key ? `${key}/` : ''}${encodeURIComponent(name)}`
}

export type ImageVariant = { url: string; width: number }

/** Resized sizes that keep the original's aspect ratio (the "og" size is a fixed social crop). */
const RESPONSIVE_SIZES = ['thumb', 'card', 'large'] as const

/**
 * The ready-made WebP versions Payload created on upload (480, 960 and 1920 px wide), narrowest
 * first. The original is only used when no resized version exists (e.g. a very small upload).
 */
export function imageVariants(media: Media): ImageVariant[] {
  const variants: ImageVariant[] = []
  for (const name of RESPONSIVE_SIZES) {
    const size = media.sizes?.[name]
    const url = size?.filename ? mediaFileUrl(media, size.filename, size.url) : undefined
    if (url && size?.width) variants.push({ url, width: size.width })
  }
  if (!variants.length) {
    const url = mediaFileUrl(media)
    if (url) variants.push({ url, width: media.width ?? 1920 })
  }
  return variants.sort((a, b) => a.width - b.width).filter((v, i, all) => i === 0 || v.width !== all[i - 1].width)
}

/** Smallest variant at least `width` wide, else the widest one. */
export function pickVariant(variants: ImageVariant[], width: number): string {
  return (variants.find((v) => v.width >= width) ?? variants[variants.length - 1]).url
}

/**
 * Full https:// address of a stored file, for search engines and link previews (sitemap images,
 * structured data, og:image): the storage CDN when configured, else the site's own file route.
 */
export function absoluteMediaUrl(media: StoredFile | null | undefined, filename?: string | null, fallback?: string | null): string | undefined {
  const url = mediaFileUrl(media, filename, fallback)
  if (!url) return undefined
  return /^https?:\/\//.test(url) ? url : absoluteUrl(url)
}
