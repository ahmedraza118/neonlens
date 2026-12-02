/**
 * SEO content refresh (Dec 2026): weddings out, the new services in, every gallery photo titled.
 *
 *   DRY=1 npm run content:refresh      → prints what would change, writes nothing
 *   (`payload run` does not pass flags like --dry on to the script, so use the DRY variable)
 *   npm run content:refresh            → backs up the current content, then applies it
 *
 * The backup (.content-backups/<time>.json) holds every document this touches, in both languages.
 */
import config from '@payload-config'
import fs from 'fs/promises'
import path from 'path'
import { getPayload } from 'payload'

import { locations } from './locations'
import { mediaTexts } from './media'
import { services } from './services'

const DRY = process.env.DRY === '1'
const payload = await getPayload({ config })
const ctx = () => ({ disableRevalidate: true })
const LOCALES = ['ro', 'en'] as const
const log = (...a: unknown[]) => console.log(DRY ? '[dry]' : '', ...a)

// ---------- Backup ----------
const backup: Record<string, unknown> = {}
for (const locale of LOCALES) {
  backup[locale] = {
    services: (await payload.find({ collection: 'services', locale, where: { id: { in: services.map((s) => s.id) } }, depth: 0, limit: 100 })).docs,
    locations: (await payload.find({ collection: 'locations', locale, depth: 0, limit: 100 })).docs,
    media: (await payload.find({ collection: 'media', locale, where: { id: { in: [...mediaTexts.keys()] } }, depth: 0, limit: 500 })).docs,
    team: (await payload.find({ collection: 'team', locale, depth: 0, limit: 100 })).docs,
    posts: (await payload.find({ collection: 'posts', locale, depth: 0, limit: 100 })).docs,
    siteSettings: await payload.findGlobal({ slug: 'site-settings', locale, depth: 0 }),
    homepage: await payload.findGlobal({ slug: 'homepage', locale, depth: 0 }),
    pricing: await payload.findGlobal({ slug: 'pricing', locale, depth: 0 }),
  }
}
if (!DRY) {
  const dir = path.resolve(process.cwd(), '.content-backups')
  await fs.mkdir(dir, { recursive: true })
  const file = path.join(dir, `${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  await fs.writeFile(file, JSON.stringify(backup, null, 1))
  console.log(`Backup written: ${file}`)
}

// ---------- Media ----------
let mediaCount = 0
for (const [id, text] of mediaTexts) {
  for (const locale of LOCALES) {
    if (!DRY) await payload.update({ collection: 'media', id, locale, context: ctx(), data: { alt: text.alt[locale], title: text.title[locale], caption: text.caption[locale] } })
  }
  mediaCount++
}
log(`Media titled, captioned and described: ${mediaCount}`)

// ---------- Services ----------
/** Copies the row ids the first (Romanian) save created onto the English rows. */
const withIds = <R extends object>(rows: R[], saved: Array<{ id?: string | null }> | null | undefined) => rows.map((r, i) => ({ id: saved?.[i]?.id ?? undefined, ...r }))

for (const s of services) {
  const current = await payload.findByID({ collection: 'services', id: s.id, locale: 'ro', depth: 0 })
  const existingSections = current.gallerySections ?? []
  const sectionRows = s.sections.map((sec, i) => ({
    id: s.sections.some((x) => x.photos) ? undefined : (existingSections[i]?.id ?? undefined),
    photos: sec.photos ?? ((existingSections[i]?.photos ?? []) as number[]),
  }))
  if (!s.sections.some((x) => x.photos) && existingSections.length !== s.sections.length) throw new Error(`Service ${s.id}: expected ${s.sections.length} sections, found ${existingSections.length}`)

  let saved: typeof current | null = null
  for (const locale of LOCALES) {
    const L = (v: { ro: string; en: string }) => v[locale]
    const data: Record<string, unknown> & { title: string; slug: string; gallerySections: unknown[]; packages: unknown[]; faqs: unknown[] } = {
      title: L(s.title),
      slug: L(s.slug),
      tagline: L(s.tagline),
      excerpt: L(s.excerpt),
      intro: L(s.intro),
      startingPrice: Math.min(...s.packages.map((p) => p.price)),
      keywords: s.keywords,
      seo: { title: L(s.seo.title), description: L(s.seo.description) },
      highlights: withIds(s.highlights.map((h) => ({ title: L(h.title), description: L(h.description) })), saved?.highlights),
      process: withIds(s.process.map((p) => ({ title: L(p.title), description: L(p.description) })), saved?.process),
      packages: withIds(
        s.packages.map((p) => ({ name: L(p.name), price: p.price, hours: p.hours, description: L(p.description), includes: p.includes[locale], popular: Boolean(p.popular) })),
        saved?.packages,
      ),
      faqs: withIds(s.faqs.map((f) => ({ question: L(f.question), answer: L(f.answer) })), saved?.faqs),
      gallerySections: sectionRows.map((row, i) => ({
        ...row,
        id: saved?.gallerySections?.[i]?.id ?? row.id,
        title: L(s.sections[i].title),
        description: L(s.sections[i].description),
      })),
      ...(s.sections.some((x) => x.photos) ? { gallery: [] } : {}),
    }
    if (DRY) {
      log(`Service ${s.id} (${locale}): ${data.title} → /${data.slug} · ${data.gallerySections.length} sections, ${data.packages.length} packages, ${data.faqs.length} FAQs`)
      continue
    }
    saved = await payload.update({ collection: 'services', id: s.id, locale, context: ctx(), depth: 0, data: data as never })
  }
}

// ---------- Locations ----------
for (const l of locations) {
  const current = await payload.findByID({ collection: 'locations', id: l.id, locale: 'ro', depth: 0 })
  const notes = (current.serviceNotes ?? []).filter((n) => {
    const sid = typeof n.service === 'object' ? n.service?.id : n.service
    return sid !== 1 && sid !== 3 // wedding-specific area texts: those services are no longer weddings
  })
  let saved: typeof current | null = null
  for (const locale of LOCALES) {
    const doc = locale === 'ro' ? current : await payload.findByID({ collection: 'locations', id: l.id, locale, depth: 0 })
    const data: Record<string, unknown> = {
      intro: l.intro[locale],
      seo: { title: l.seo.title[locale], description: l.seo.description[locale] },
      venues: (doc.venues ?? []).map((v, i) => ({ id: v.id, name: v.name, description: l.venues?.[i]?.[locale] ?? v.description })),
      serviceNotes: notes.map((n) => ({ id: n.id, service: typeof n.service === 'object' ? n.service?.id : n.service, indexable: n.indexable, content: (doc.serviceNotes ?? []).find((x) => x.id === n.id)?.content ?? n.content })),
    }
    if (l.faqs) data.faqs = l.faqs.map((f, i) => ({ id: (saved?.faqs ?? current.faqs)?.[i]?.id ?? undefined, question: f.question[locale], answer: f.answer[locale] }))
    if (DRY) {
      log(`Location ${l.id} (${locale}): ${doc.name} · venues ${(data.venues as unknown[]).length}, notes ${notes.length}/${current.serviceNotes?.length ?? 0}`)
      continue
    }
    saved = await payload.update({ collection: 'locations', id: l.id, locale, context: ctx(), depth: 0, data: data as never })
  }
}

// ---------- Site settings, homepage, pricing ----------
const site = {
  tagline: { ro: 'Fotograf și videograf în București: familie, evenimente și branduri', en: 'Photographer and videographer in Bucharest for families, events and brands' },
  description: {
    ro: 'Lumenza este un studio foto-video din București. Facem ședințe foto de familie și de cuplu, ședințe foto în oraș pentru localnici și turiști, fotografii la aniversări și petreceri, botezuri, evenimente corporate și culturale, fotografie pentru restaurante și hoteluri, fotografie de produs și video de prezentare pentru firme, în București și Ilfov. Lucrăm în română și engleză.',
    en: 'Lumenza is a photo and video studio in Bucharest. We do family and couple photoshoots, city photoshoots for locals and visitors, birthday and party photography, christenings, corporate and cultural events, restaurant and hotel photography, product photography and company videos across Bucharest and Ilfov. We work in English and Romanian.',
  },
  aboutHeading: { ro: 'Fotografii sincere pentru oameni, evenimente și branduri din București.', en: 'Honest photos for people, events and brands in Bucharest.' },
  aboutBody: {
    ro: 'Lumenza este un studio foto-video din București. Din 2016 fotografiem și filmăm familii, cupluri, aniversări, botezuri, evenimente, restaurante și branduri în București, în județul Ilfov și în localitățile din jurul Capitalei.\n\nPregătim fiecare ședință cu grijă, iar în ziua fotografierii lăsăm momentele reale să se întâmple. Scrieți-ne în română sau în engleză și povestiți-ne ce plănuiți.',
    en: 'Lumenza is a photo and video studio in Bucharest. Since 2016 we have photographed and filmed families, couples, birthdays, christenings, events, restaurants and brands across Bucharest, Ilfov County and the towns around the capital.\n\nWe prepare every shoot with care, and on the day we let the real moments happen. Write to us in English or Romanian and tell us what you are planning.',
  },
  faqs: {
    0: {
      ro: 'Pentru weekendurile din mai–septembrie și din decembrie vă recomandăm să ne scrieți cu 3–6 săptămâni înainte. Ședințele foto de familie, de cuplu sau în oraș se pot programa adesea și în aceeași săptămână, iar evenimentele corporate au nevoie de obicei de 2–4 săptămâni. Verificați data prin formularul de contact: vă răspundem în maximum 24 de ore, în română sau în engleză.',
      en: 'For weekends from May to September and in December, we recommend writing to us 3–6 weeks ahead. Family, couple and city photoshoots can often be booked the same week, and corporate events usually need 2–4 weeks. Check your date through the contact form: we reply within 24 hours, in English or Romanian.',
    },
    3: {
      ro: 'Primiți un preview în 48–72 de ore. Galeria completă ajunge de obicei în 1–3 săptămâni, în funcție de serviciu, iar filmele editate în 2–6 săptămâni. Termenul exact îl găsiți în ofertă.',
      en: 'You get a sneak peek within 48–72 hours. The full gallery usually arrives in 1–3 weeks depending on the service, and edited films in 2–6 weeks. The exact timeline is in your quote.',
    },
  } as Record<number, { ro: string; en: string }>,
}
const home = {
  heroHeading: { ro: 'Fotograf și videograf în București: familie, evenimente și branduri', en: 'Photographer & videographer in Bucharest for families, events & brands' },
  heroSubheading: {
    ro: 'Suntem Lumenza, o echipă foto-video din București. Facem ședințe foto de familie și de cuplu, fotografii la aniversări și evenimente, imagini pentru restaurante și filme pentru branduri, în București și Ilfov.',
    en: 'We are Lumenza, a photo and video team in Bucharest. We create family and couple photoshoots, birthday and event photography, restaurant imagery and brand films across Bucharest and Ilfov.',
  },
}
const addOns: Record<number, { services: number[]; name: { ro: string; en: string }; description: { ro: string; en: string } }> = {
  0: { services: [4, 8, 9], name: { ro: 'Al doilea fotograf', en: 'Second photographer' }, description: { ro: 'Un al doilea unghi la evenimentele mari, ca să nu ratăm niciun moment.', en: 'A second angle at large events, so no moment is missed.' } },
  1: { services: [2], name: { ro: 'Al doilea videograf', en: 'Second videographer' }, description: { ro: 'Pentru interviuri cu două camere și filmări mai complexe.', en: 'For two-camera interviews and more complex shoots.' } },
  2: { services: [2, 3], name: { ro: 'Filmare cu drona (avize incluse)', en: 'Drone footage (permits included)' }, description: { ro: 'Cadre aeriene ale locației, acolo unde zborul este permis.', en: 'Aerial shots of the venue, where flying is allowed.' } },
  3: { services: [1, 7], name: { ro: 'Locație suplimentară', en: 'Extra location' }, description: { ro: 'O a doua zonă în aceeași ședință, cu drumul dintre locații inclus.', en: 'A second area in the same session, with the trip between locations included.' } },
  4: { services: [1, 8], name: { ro: 'Album foto fine-art 30×30', en: 'Fine-art photo album 30×30' }, description: { ro: 'Album tipărit, cu fotografiile alese de voi.', en: 'A printed album with the photos you choose.' } },
  5: { services: [3, 8, 9], name: { ro: 'Reel vertical (9:16) pentru social media', en: 'Vertical reel (9:16) for social media' }, description: { ro: 'Un video scurt, gata de postat pe Instagram și TikTok.', en: 'A short video ready to post on Instagram and TikTok.' } },
  6: { services: [4, 9], name: { ro: 'Selecție în aceeași zi', en: 'Same-day selects' }, description: { ro: 'Primele fotografii editate, trimise în aceeași zi pentru presă și social media.', en: 'The first edited photos, sent the same day for press and social media.' } },
  7: { services: [2], name: { ro: 'Variante extra pentru social media (×5)', en: 'Extra social media cut-downs (×5)' }, description: { ro: 'Cinci versiuni scurte ale filmului, în formatele fiecărei platforme.', en: 'Five short versions of the film, in each platform’s format.' } },
  8: { services: [5], name: { ro: 'Styling lifestyle și recuzită', en: 'Lifestyle styling and props' }, description: { ro: 'Recuzită și stilizare pentru imaginile lifestyle ale produselor.', en: 'Props and styling for lifestyle product images.' } },
}
const rates: Record<number, { baseFee: number; hourlyRate: number; minHours: number; maxHours: number }> = {
  1: { baseFee: 900, hourlyRate: 300, minHours: 1, maxHours: 4 }, // 1200 for 1 h, the starting price
  3: { baseFee: 600, hourlyRate: 300, minHours: 3, maxHours: 10 }, // 1500 for 3 h
  7: { baseFee: 100, hourlyRate: 100, minHours: 2, maxHours: 6 }, // 300
  8: { baseFee: 200, hourlyRate: 150, minHours: 4, maxHours: 10 }, // 800
  9: { baseFee: 300, hourlyRate: 150, minHours: 4, maxHours: 10 }, // 900
}

for (const locale of LOCALES) {
  const s = await payload.findGlobal({ slug: 'site-settings', locale, depth: 0 })
  const p = await payload.findGlobal({ slug: 'pricing', locale, depth: 0 })
  const siteData = {
    tagline: site.tagline[locale],
    description: site.description[locale],
    about: { ...s.about, heading: site.aboutHeading[locale], body: site.aboutBody[locale] },
    generalFaqs: (s.generalFaqs ?? []).map((f, i) => ({ ...f, answer: site.faqs[i]?.[locale] ?? f.answer })),
  }
  const homeData = { heroHeading: home.heroHeading[locale], heroSubheading: home.heroSubheading[locale] }
  const sid = (x: unknown) => (typeof x === 'object' && x ? (x as { id: number }).id : (x as number))
  const existingRates = (p.rates ?? []).filter((r) => !(sid(r.service) in rates) || [1, 3].includes(sid(r.service)))
  const pricingData = {
    rates: [
      ...existingRates.map((r) => ({ ...r, service: sid(r.service), ...(rates[sid(r.service)] ?? {}) })),
      ...[7, 8, 9].map((service) => ({ service, ...rates[service] })),
    ],
    addOns: (p.addOns ?? []).map((a, i) => (addOns[i] ? { ...a, services: addOns[i].services, name: addOns[i].name[locale], description: addOns[i].description[locale] } : { ...a, services: (a.services ?? []).map(sid) })),
  }
  if (DRY) {
    log(`Globals (${locale}): tagline "${siteData.tagline}", hero "${homeData.heroHeading}", rates ${pricingData.rates.length}, add-ons ${pricingData.addOns.length}`)
    continue
  }
  await payload.updateGlobal({ slug: 'site-settings', locale, context: ctx(), data: siteData as never })
  await payload.updateGlobal({ slug: 'homepage', locale, context: ctx(), data: homeData as never })
  // Rates are the same in both languages; writing them once keeps the new rows' ids stable.
  await payload.updateGlobal({ slug: 'pricing', locale, context: ctx(), data: (locale === 'ro' ? pricingData : { addOns: pricingData.addOns.map((a, i) => ({ ...a, id: undefined, ...(p.addOns?.[i]?.id ? { id: p.addOns[i].id } : {}) })) }) as never })
}

// ---------- Team ----------
const team = (await payload.find({ collection: 'team', locale: 'ro', depth: 0, limit: 10 })).docs
for (const m of team) {
  const sidOf = (x: unknown) => (typeof x === 'object' && x ? (x as { id: number }).id : (x as number | null))
  const skills = (m.skills ?? []).map((k) => ({ ...k, service: [1, 3].includes(sidOf(k.service) ?? 0) ? null : sidOf(k.service) }))
  const svc = [...new Set([...(m.services ?? []).map((x) => sidOf(x) as number), 7, 8, 9])]
  for (const locale of LOCALES) {
    const seo = {
      title: { ro: `${m.name}, fotograf și videograf în București | Lumenza`, en: `${m.name}, Photographer & Videographer in Bucharest | Lumenza` }[locale],
      description: {
        ro: `${m.name} face parte din echipa Lumenza din București: fotografie și video la evenimente, portrete și proiecte comerciale, în română sau engleză.`,
        en: `${m.name} is part of the Lumenza team in Bucharest: photography and video for events, portraits and commercial projects, in English or Romanian.`,
      }[locale],
    }
    if (DRY) {
      log(`Team ${m.name} (${locale}): ${seo.title}`)
      continue
    }
    await payload.update({ collection: 'team', id: m.id, locale, context: ctx(), data: { seo, ...(locale === 'ro' ? { skills, services: svc } : {}) } as never })
  }
}

// ---------- Blog SEO (non-wedding posts) ----------
const postSeo: Record<string, { title: { ro: string; en: string }; description: { ro: string; en: string } }> = {
  'brief-video-prezentare-firma-bucuresti': {
    title: { ro: 'Brief pentru video de prezentare firmă: model | Lumenza', en: 'How to Write a Company Video Brief | Lumenza' },
    description: {
      ro: 'Un model simplu de brief pe o singură pagină pentru video-ul de prezentare a firmei: ce scrieți, ce întrebări vă punem și cum economisiți timp și buget.',
      en: 'A simple one-page brief template for your company presentation video: what to write, what we will ask and how to save time and budget.',
    },
  },
  'checklist-fotografie-produs-magazin-online': {
    title: { ro: 'Checklist fotografie produs pentru magazin online | Lumenza', en: 'Product Photography Checklist for Online Shops | Lumenza' },
    description: {
      ro: 'Tot ce trebuie pregătit înainte de o ședință de fotografie de produs pentru magazinul online: produse, cantități, unghiuri și formate.',
      en: 'Everything to prepare before a product photoshoot for your online shop: products, quantities, angles and formats.',
    },
  },
}
for (const [slug, seo] of Object.entries(postSeo)) {
  const post = (await payload.find({ collection: 'posts', locale: 'ro', where: { slug: { equals: slug } }, depth: 0, limit: 1 })).docs[0]
  if (!post) {
    log(`Post ${slug}: not found`)
    continue
  }
  for (const locale of LOCALES) {
    if (DRY) {
      log(`Post ${post.id} (${locale}): ${seo.title[locale]} [${post._status}]`)
      continue
    }
    await payload.update({ collection: 'posts', id: post.id, locale, context: ctx(), data: { seo: { title: seo.title[locale], description: seo.description[locale] }, _status: post._status ?? 'published' } as never })
  }
}

console.log(DRY ? 'Dry run finished: nothing was written.' : 'Content refresh applied.')
process.exit(0)
