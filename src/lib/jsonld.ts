import { intlLocale, type Locale, withLocale } from '@/i18n/config'
import type { Location, Media, Post, Project, Service, SiteSetting, Team, Testimonial } from '@/payload-types'

import { absoluteMediaUrl } from './media-url'
import { SHOW_PRICES, socialLinks } from './site'
import { absoluteUrl, isPlaceholderMedia } from './utils'

/**
 * Schema.org structured data. Google uses it for rich results (stars, FAQs, breadcrumbs,
 * video thumbnails) and to understand that this is a local business serving specific cities.
 */

type Json = Record<string, unknown>
const ORG_ID = absoluteUrl('/#business')

function imageUrl(media: Media | number | null | undefined): string | undefined {
  if (!media || typeof media !== 'object' || !media.url || isPlaceholderMedia(media)) return undefined
  return absoluteMediaUrl(media)
}

export function imageObject(media: Media | number | null | undefined, extra: Json = {}): Json | undefined {
  if (!media || typeof media !== 'object' || !media.url || isPlaceholderMedia(media)) return undefined
  return {
    '@type': 'ImageObject',
    contentUrl: absoluteMediaUrl(media),
    url: absoluteMediaUrl(media),
    width: media.width ?? undefined,
    height: media.height ?? undefined,
    caption: media.caption || media.alt,
    description: media.alt,
    creator: { '@id': ORG_ID },
    copyrightNotice: '© Lumenza',
    creditText: 'Lumenza',
    acquireLicensePage: absoluteUrl('/contact'),
    ...extra,
  }
}

/** A served area: a county ("Județul Ilfov") is an AdministrativeArea, Bucharest and towns are cities. */
function placeSchema(l: Location, withGeo: boolean): Json {
  const county = Boolean(l.region && l.name !== l.region && l.name.includes(l.region))
  return {
    '@type': county ? 'AdministrativeArea' : 'City',
    name: l.name,
    ...(withGeo && l.geo?.lat && l.geo?.lng ? { geo: { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng } } : {}),
    ...(l.region && l.region !== l.name && !county ? { containedInPlace: { '@type': 'AdministrativeArea', name: l.region } } : {}),
  }
}

export function localBusiness(
  settings: SiteSetting,
  opts: { locations?: Location[]; services?: Service[]; rating?: { value: number; count: number } | null; lang?: Locale } = {},
): Json {
  const social = socialLinks(settings.social).map(([, url]) => url)
  if (settings.googleBusinessProfileUrl) social.push(settings.googleBusinessProfileUrl)
  const lang = opts.lang ?? 'ro'
  const geo = settings.geo?.lat && settings.geo?.lng ? { latitude: settings.geo.lat, longitude: settings.geo.lng } : null

  // Service area: every city/area page, plus a circle around the studio (Bucharest + Ilfov ≈ 40 km).
  const areaServed: Json[] = [
    ...(opts.locations ?? []).map((l) => placeSchema(l, true)),
    ...(geo ? [{ '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', ...geo }, geoRadius: 40000 }] : []),
  ]

  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': ORG_ID,
    name: settings.businessName,
    description: settings.description,
    url: absoluteUrl(withLocale('/', lang)),
    inLanguage: intlLocale[lang],
    knowsLanguage: ['ro-RO', 'en'],
    email: settings.email,
    telephone: settings.phone,
    priceRange: SHOW_PRICES ? (settings.priceRange ?? undefined) : undefined,
    image: imageUrl(settings.defaultOgImage),
    // Falls back to the brand mark in /public/brand until a logo is uploaded in Business & SEO settings.
    logo: imageUrl(settings.logo) ?? absoluteUrl('/brand/lumenza-logo-512.png'),
    foundingDate: settings.foundingYear ? String(settings.foundingYear) : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address?.street || undefined,
      addressLocality: settings.address?.city,
      addressRegion: settings.address?.region || undefined,
      postalCode: settings.address?.postalCode || undefined,
      addressCountry: settings.address?.country,
    },
    geo:
      settings.geo?.lat && settings.geo?.lng
        ? { '@type': 'GeoCoordinates', latitude: settings.geo.lat, longitude: settings.geo.lng }
        : undefined,
    areaServed: areaServed.length ? areaServed : undefined,
    hasMap: settings.googleBusinessProfileUrl || (geo ? `https://www.google.com/maps?q=${geo.latitude},${geo.longitude}` : undefined),
    currenciesAccepted: settings.currency,
    paymentAccepted: 'Card, Bank transfer, Apple Pay, Google Pay',
    openingHoursSpecification: settings.openingHours?.map((o) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: o.days ?? [],
      opens: o.opens,
      closes: o.closes,
    })),
    sameAs: social.length ? social : undefined,
    aggregateRating: opts.rating
      ? { '@type': 'AggregateRating', ratingValue: opts.rating.value, reviewCount: opts.rating.count, bestRating: 5 }
      : undefined,
    hasOfferCatalog: opts.services?.length
      ? {
          '@type': 'OfferCatalog',
          name: 'Photography & videography services',
          itemListElement: opts.services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, url: absoluteUrl(withLocale(`/services/${s.slug}`, lang)) },
            priceSpecification: SHOW_PRICES ? { '@type': 'PriceSpecification', minPrice: s.startingPrice, priceCurrency: settings.currency } : undefined,
          })),
        }
      : undefined,
  }
}

export function website(settings: SiteSetting, lang: Locale = 'en'): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    url: absoluteUrl(withLocale('/', lang)),
    name: settings.businessName,
    // Tells Google which "Lumenza" this is (the name is shared with brands abroad) and helps it show the site name.
    alternateName: [`${settings.businessName} București`, `${settings.businessName} Foto Video`, 'lumenza.ro'],
    inLanguage: ['en-GB', 'ro-RO'],
    publisher: { '@id': ORG_ID },
  }
}

export function serviceSchema(service: Service, settings: SiteSetting, location?: Location | null, lang: Locale = 'en'): Json {
  const path = withLocale(location ? `/services/${service.slug}/${location.slug}` : `/services/${service.slug}`, lang)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absoluteUrl(`${path}#service`),
    name: location ? `${service.title} — ${location.name}` : service.title,
    inLanguage: intlLocale[lang],
    serviceType: service.title,
    description: service.excerpt,
    url: absoluteUrl(path),
    image: imageUrl(service.heroImage),
    provider: { '@id': ORG_ID },
    areaServed: location ? placeSchema(location, false) : undefined,
    // No Offer prices while prices are hidden on the site: structured data must match the page.
    offers: SHOW_PRICES
      ? (service.packages ?? []).map((p) => ({
          '@type': 'Offer',
          name: p.name,
          price: p.price,
          priceCurrency: settings.currency,
          description: p.description ?? undefined,
          url: absoluteUrl(withLocale(`/book?service=${service.slug}`, lang)),
        }))
      : undefined,
  }
}

export function faqSchema(faqs: Array<{ question: string; answer: string }> | null | undefined): Json | null {
  if (!faqs || faqs.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function reviewSchema(t: Testimonial): Json {
  return {
    '@type': 'Review',
    author: { '@type': 'Person', name: t.name },
    datePublished: t.date?.slice(0, 10),
    reviewBody: t.quote,
    reviewRating: { '@type': 'Rating', ratingValue: t.rating, bestRating: 5 },
    itemReviewed: { '@id': ORG_ID },
  }
}

export function videoSchema(
  video: Project['video'] | Service['video'],
  fallback: { name: string; description: string; thumbnail?: Media | number | null; uploadDate?: string },
): Json | null {
  if (!video || video.provider === 'none') return null
  const file = video.provider === 'upload' && video.file && typeof video.file === 'object' ? video.file : null
  const thumb =
    video.provider === 'mux' && video.muxPlaybackId
      ? `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?width=1280`
      : video.provider === 'youtube' && video.youtubeId
        ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
        : imageUrl(file && typeof file.poster === 'object' ? file.poster : fallback.thumbnail)
  const contentUrl =
    video.provider === 'mux' && video.muxPlaybackId
      ? `https://stream.mux.com/${video.muxPlaybackId}.m3u8`
      : file?.url
        ? absoluteMediaUrl(file)
        : undefined
  const embedUrl =
    video.provider === 'youtube' && video.youtubeId ? `https://www.youtube.com/embed/${video.youtubeId}` : undefined
  if (!contentUrl && !embedUrl) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title || fallback.name,
    description: video.description || fallback.description,
    thumbnailUrl: thumb ? [thumb] : undefined,
    uploadDate: fallback.uploadDate,
    duration: video.durationSeconds ? `PT${Math.round(video.durationSeconds)}S` : undefined,
    contentUrl,
    embedUrl,
  }
}

export function projectSchema(project: Project, lang: Locale = 'en'): Json {
  const path = withLocale(`/portfolio/${project.slug}`, lang)
  const gallery = (project.gallery ?? []).map((m) => imageObject(m)).filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': absoluteUrl(`${path}#work`),
    inLanguage: intlLocale[lang],
    name: project.title,
    headline: project.title,
    abstract: project.excerpt,
    dateCreated: project.date?.slice(0, 10),
    url: absoluteUrl(path),
    creator: { '@id': ORG_ID },
    image: [imageObject(project.coverImage), ...gallery].filter(Boolean),
    locationCreated: project.location && typeof project.location === 'object' ? { '@type': 'Place', name: project.venue || project.location.name } : undefined,
  }
}

export function articleSchema(post: Post, settings: SiteSetting, lang: Locale = 'en'): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    inLanguage: intlLocale[lang],
    image: imageUrl(post.coverImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Organization', name: post.author || settings.businessName },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: absoluteUrl(withLocale(`/blog/${post.slug}`, lang)),
  }
}

/**
 * A team member as a Person who works for the business (helps Google connect people and brand).
 * No personal profiles (sameAs): clients reach the studio, not individual team members.
 */
export function personSchema(member: Team, opts: { lang?: Locale; jobTitle?: string; knowsLanguage?: string[] } = {}): Json {
  const lang = opts.lang ?? 'ro'
  const url = absoluteUrl(withLocale(`/team/${member.slug}`, lang))
  const services = (member.services ?? []).filter((s): s is Service => typeof s === 'object' && s !== null)
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#person`,
    name: member.name,
    url,
    jobTitle: opts.jobTitle ?? member.role,
    description: member.shortBio,
    image: imageUrl(member.photo),
    worksFor: { '@id': ORG_ID },
    knowsLanguage: opts.knowsLanguage?.length ? opts.knowsLanguage : undefined,
    knowsAbout: [...new Set([...(member.skills ?? []).map((s) => s.name), ...(member.specialties ?? []), ...services.map((s) => s.title)])].filter(Boolean),
  }
}

/** The team page: an ordered list of the people, each linking to their profile. */
export function teamListSchema(members: Team[], lang: Locale = 'ro'): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: members.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(withLocale(`/team/${m.slug}`, lang)),
      name: m.name,
    })),
  }
}
