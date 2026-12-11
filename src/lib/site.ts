import type { Dictionary } from '@/i18n/dictionaries'

/**
 * Prices are hidden while the studio is new: every client gets a tailored offer after sending a
 * booking request. Set to true to show package prices, "from €X", the pricing page and the quote
 * calculator again (the Pricing global and package prices in the admin are kept).
 */
export const SHOW_PRICES = false

/** Main navigation; labels come from the dictionary (t.nav[key]). */
export const NAV = [
  { href: '/portfolio', key: 'portfolio' },
  { href: '/services', key: 'services' },
  { href: '/about', key: 'about' },
  { href: '/team', key: 'team' },
  { href: '/blog', key: 'journal' },
  { href: '/contact', key: 'contact' },
] as const satisfies ReadonlyArray<{ href: string; key: keyof Dictionary['nav'] }>

/** Content-driven pages: hidden from menus and the sitemap while they are empty. */
export const CONTENT_PAGES = { '/portfolio': 'portfolio', '/blog': 'blog', '/reviews': 'reviews', '/team': 'team' } as const
export type ContentPage = (typeof CONTENT_PAGES)[keyof typeof CONTENT_PAGES]

export const isShown = (path: string, presence: Partial<Record<ContentPage, boolean>> | undefined) => {
  const key = CONTENT_PAGES[path as keyof typeof CONTENT_PAGES]
  return !key || !presence || presence[key] !== false
}

/** Display names for the Site settings → Social fields (used by the footer and /links). */
export const SOCIAL_LABELS: Record<string, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  facebook: 'Facebook',
  vimeo: 'Vimeo',
  linkedin: 'LinkedIn',
}

/** Filled-in social profiles as [field, url] pairs, in the order above. */
export const socialLinks = (social: Record<string, unknown> | null | undefined): [string, string][] =>
  Object.keys(SOCIAL_LABELS).flatMap((k) => {
    const v = social?.[k]
    return typeof v === 'string' && v.length > 0 ? [[k, v] as [string, string]] : []
  })
