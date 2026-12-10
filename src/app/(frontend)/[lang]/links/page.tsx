import type { Metadata } from 'next'
import Link from 'next/link'

import { LogoMark } from '@/components/LogoMark'
import { localeFromParams } from '@/i18n/server'
import type { Locale } from '@/i18n/config'
import { getSettings } from '@/lib/queries'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

const PATH = '/links'

type Props = { params: Promise<{ lang: string }> }

/**
 * Link-in-bio page (lumenza.ro/linkuri · /en/links): every way to reach the studio in one place,
 * for the bio link on Instagram, TikTok, Facebook and WhatsApp. Social accounts appear here as soon
 * as they are filled in Admin → Business & SEO settings → Social.
 */
const copy: Record<Locale, {
  metaTitle: string
  metaDescription: string
  intro: string
  whatsapp: string
  book: string
  call: string
  visitors: string
  services: string
  pricing: string
  review: string
  maps: string
  email: string
  follow: string
  website: string
  hours: string
}> = {
  ro: {
    metaTitle: 'Lumenza: toate linkurile, fotograf și videograf în București',
    metaDescription: 'Rezervă o ședință foto în București, scrie-ne pe WhatsApp, vezi prețurile și urmărește Lumenza pe Instagram. Toate linkurile într-un singur loc.',
    intro: 'Fotograf și videograf în București și Ilfov. Ședințe foto, evenimente, branduri și turiști, în română și engleză.',
    whatsapp: 'Scrie-ne pe WhatsApp',
    book: 'Rezervă o dată',
    call: 'Sună-ne',
    visitors: 'Ședință foto pentru turiști în București',
    services: 'Toate serviciile',
    pricing: 'Prețuri',
    review: 'Lasă-ne o recenzie pe Google',
    maps: 'Lumenza pe Google Maps',
    email: 'Trimite-ne un email',
    follow: 'Urmărește-ne',
    website: 'lumenza.ro',
    hours: 'Deschis zilnic, 08:00–22:00 · suport online non-stop',
  },
  en: {
    metaTitle: 'Lumenza links: photographer and videographer in Bucharest',
    metaDescription: 'Book a photoshoot in Bucharest, message us on WhatsApp, see prices and follow Lumenza on Instagram. All our links in one place.',
    intro: 'Photographer and videographer in Bucharest and Ilfov. Photoshoots, events, brands and visitors, in English and Romanian.',
    whatsapp: 'Message us on WhatsApp',
    book: 'Book a date',
    call: 'Call us',
    visitors: 'Vacation photoshoot in Bucharest',
    services: 'All services',
    pricing: 'Prices',
    review: 'Leave us a Google review',
    maps: 'Lumenza on Google Maps',
    email: 'Send us an email',
    follow: 'Follow us',
    website: 'lumenza.ro',
    hours: 'Open every day, 08:00–22:00 · 24/7 online support',
  },
}

const SOCIAL_LABELS: Record<string, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  facebook: 'Facebook',
  vimeo: 'Vimeo',
  linkedin: 'LinkedIn',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await localeFromParams(params)
  return buildMetadata({ title: copy[lang].metaTitle, description: copy[lang].metaDescription, path: PATH, lang })
}

const primary = 'flex min-h-14 w-full items-center justify-center rounded-2xl bg-accent px-5 text-center font-semibold text-white transition hover:bg-accent-strong'
const secondary = 'flex min-h-14 w-full items-center justify-center rounded-2xl border border-line bg-surface px-5 text-center font-semibold transition hover:border-accent hover:text-accent'

export default async function LinksPage({ params }: Props) {
  const { lang, href } = await localeFromParams(params)
  const c = copy[lang]
  const settings = await getSettings()
  const whatsapp = settings.whatsapp?.replace(/\D/g, '')
  const phoneHref = settings.phone ? `tel:${settings.phone.replace(/[^\d+]/g, '')}` : null
  const socials = Object.entries(settings.social ?? {}).filter(
    (e): e is [string, string] => typeof e[1] === 'string' && e[1].length > 0 && e[0] in SOCIAL_LABELS,
  )

  return (
    <section className="container-x py-12 sm:py-16">
      <div className="mx-auto max-w-md text-center">
        <LogoMark className="mx-auto h-16 w-16 text-accent" />
        <h1 className="mt-4 text-3xl font-bold">{settings.businessName}</h1>
        <p className="mt-3 text-muted">{c.intro}</p>
        <p className="mt-2 text-sm text-muted">{c.hours}</p>

        <ul className="mt-8 space-y-3">
          {whatsapp && (
            <li>
              <a className={primary} href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
                {c.whatsapp}
              </a>
            </li>
          )}
          <li>
            <Link className={primary} href={href('/book')}>
              {c.book}
            </Link>
          </li>
          <li>
            <Link className={secondary} href={href('/vacation-photographer-bucharest')}>
              {c.visitors}
            </Link>
          </li>
          <li>
            <Link className={secondary} href={href('/services')}>
              {c.services}
            </Link>
          </li>
          <li>
            <Link className={secondary} href={href('/pricing')}>
              {c.pricing}
            </Link>
          </li>
          {settings.googleReviewUrl && (
            <li>
              <a className={secondary} href={settings.googleReviewUrl} target="_blank" rel="noopener noreferrer">
                {c.review}
              </a>
            </li>
          )}
          {settings.googleBusinessProfileUrl && (
            <li>
              <a className={secondary} href={settings.googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
                {c.maps}
              </a>
            </li>
          )}
          {phoneHref && (
            <li>
              <a className={secondary} href={phoneHref}>
                {c.call} · {settings.phone}
              </a>
            </li>
          )}
          {settings.email && (
            <li>
              <a className={secondary} href={`mailto:${settings.email}`}>
                {c.email}
              </a>
            </li>
          )}
        </ul>

        {socials.length > 0 && (
          <>
            <h2 className="mt-10 text-sm font-semibold uppercase tracking-wider text-muted">{c.follow}</h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-3">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a
                    className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-semibold transition hover:border-accent hover:text-accent"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer me"
                  >
                    {SOCIAL_LABELS[key]}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-10 text-sm">
          <Link href={href('/')} className="font-semibold text-accent hover:underline">
            {c.website}
          </Link>
        </p>
      </div>
    </section>
  )
}
