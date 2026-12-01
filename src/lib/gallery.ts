import type { Media, Service } from '@/payload-types'

import { isPlaceholderMedia } from './utils'

type Rendition = { url: string; width: number; height: number }

/** Everything the gallery needs about one photo or video, small enough to send to the browser. */
export type GalleryItem = {
  id: number
  kind: 'image' | 'video'
  alt: string
  /** Optional short title from the CMS ("Primul dans"), shown on hover and in the viewer. */
  title: string | null
  caption: string | null
  /** Tile: a ~960px version (fast to load, still sharp on phones and in a 4-column grid). */
  tile: Rendition | null
  /** Full-screen viewer: the 1920px version, or the original when no rendition exists. */
  full: Rendition | null
  /** Video file (only for videos). */
  video: string | null
  /** Still shown before a video plays. */
  poster: string | null
  blur: string | null
  /** Focal point from the CMS, so cropped tiles keep the subject in view. */
  focus: string | null
  /** Which section (service) it belongs to, e.g. "fotograf-nunta". */
  section: string | null
  /** Titled group inside the service ("Ședință foto de cuplu"); null for photos outside a group. */
  group: string | null
}

const rendition = (url: string | null | undefined, width: number | null | undefined, height: number | null | undefined): Rendition | null =>
  url && width && height ? { url, width, height } : null

/** A CMS upload as a gallery item, or null for placeholders and missing files. */
export function toGalleryItem(media: Media | number | null | undefined, section: string | null = null, fallbackAlt = '', group: string | null = null): GalleryItem | null {
  if (!media || typeof media !== 'object' || !media.url || isPlaceholderMedia(media)) return null
  const isVideo = Boolean(media.mimeType?.startsWith('video/'))
  const original = rendition(media.url, media.width, media.height)
  const poster = typeof media.poster === 'object' && media.poster ? media.poster : null
  const posterUrl = poster?.sizes?.large?.url || poster?.url || null
  return {
    id: media.id,
    kind: isVideo ? 'video' : 'image',
    // "a" or an empty alt tells Google and screen readers nothing: describe it by its section instead.
    alt: (media.alt ?? '').trim().length >= 3 ? media.alt.trim() : fallbackAlt,
    title: media.title?.trim() || null,
    caption: media.caption?.trim() || null,
    tile: isVideo ? null : rendition(media.sizes?.card?.url, media.sizes?.card?.width, media.sizes?.card?.height) ?? original,
    full: isVideo ? null : rendition(media.sizes?.large?.url, media.sizes?.large?.width, media.sizes?.large?.height) ?? original,
    video: isVideo ? media.url : null,
    poster: posterUrl,
    blur: media.blurDataURL || null,
    focus: media.focalX != null && media.focalY != null ? `${media.focalX}% ${media.focalY}%` : null,
    section,
    group,
  }
}

/** Gallery items from several uploads, without repeats (the same photo can sit in two galleries). */
export function galleryItems(entries: Array<{ media: Media | number | null | undefined; section?: string | null; label?: string; group?: string | null }>): GalleryItem[] {
  const seen = new Set<number>()
  const out: GalleryItem[] = []
  for (const { media, section, label, group } of entries) {
    const name = [label, group].filter(Boolean).join(' — ')
    const item = toGalleryItem(media, section ?? null, name ? `${name} — ${out.length + 1}` : '', group ?? null)
    if (!item || seen.has(item.id)) continue
    seen.add(item.id)
    out.push(item)
  }
  return out
}

/** A service's photos in display order: each titled section, then the photos outside a section. */
export function serviceGalleryEntries(service: Service, label?: string) {
  const section = service.slug ?? null
  return [
    ...(service.gallerySections ?? []).flatMap((g) => (g.photos ?? []).map((media) => ({ media, section, label: label ?? service.title, group: g.title?.trim() || null }))),
    ...(service.gallery ?? []).map((media) => ({ media, section, label: label ?? service.title, group: null })),
  ]
}

export type GalleryGroup = { title: string | null; description: string | null; items: GalleryItem[] }

/** Items split into their titled groups, in order; photos outside a group come last. */
export function groupGalleryItems(items: GalleryItem[], descriptions: Record<string, string | null | undefined> = {}): GalleryGroup[] {
  const groups: GalleryGroup[] = []
  for (const item of items) {
    let group = groups.find((g) => g.title === item.group)
    if (!group) groups.push((group = { title: item.group, description: (item.group && descriptions[item.group]) || null, items: [] }))
    group.items.push(item)
  }
  return [...groups.filter((g) => g.title), ...groups.filter((g) => !g.title)]
}
