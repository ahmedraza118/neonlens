/**
 * Removes prices from CMS text (service summaries, Google descriptions, service FAQs and the
 * general deposit FAQ), to match SHOW_PRICES = false in src/lib/site.ts.
 *
 * Each change only applies when the current text is exactly the old text below, so anything the
 * owner has edited since is left alone and reported. Package prices stay in the admin (hidden).
 *
 *   DRY=1 npm run prices:hide   → shows what would change, writes nothing
 *   npm run prices:hide         → applies (the local .env points at the LIVE database)
 */
import { getPayload } from 'payload'

import config from '@payload-config'

type Locale = 'ro' | 'en'
const DRY = process.env.DRY === '1'

const EXCERPTS: Record<number, Partial<Record<Locale, [string, string]>>> = {
  5: {
    ro: ['Fotografie de produs în București: packshot-uri pe fundal alb pentru magazinul online și eMAG, plus imagini lifestyle pentru Instagram și reclame. De la 300 €.', 'Fotografie de produs în București: packshot-uri pe fundal alb pentru magazinul online și eMAG, plus imagini lifestyle pentru Instagram și reclame.'],
    en: ['Product photography in Bucharest: white-background packshots for your online shop and marketplaces, plus lifestyle images for Instagram and ads. From €300.', 'Product photography in Bucharest: white-background packshots for your online shop and marketplaces, plus lifestyle images for Instagram and ads.'],
  },
  6: {
    ro: ['Fotograf de botez în București și Ilfov, discret și atent: slujba ortodoxă, nașii, familia și petrecerea de după, în fotografii și film. De la 450 €.', 'Fotograf de botez în București și Ilfov, discret și atent: slujba ortodoxă, nașii, familia și petrecerea de după, în fotografii și film.'],
    en: ['Christening photographer in Bucharest and Ilfov, discreet and attentive: the Orthodox service, godparents, family and the party afterwards, in photos and film. From €450.', 'Christening photographer in Bucharest and Ilfov, discreet and attentive: the Orthodox service, godparents, family and the party afterwards, in photos and film.'],
  },
}

const SEO: Record<number, Partial<Record<Locale, [string, string]>>> = {
  7: {
    ro: ['Ședință foto în București pentru cupluri, familii, prieteni și turiști: Ateneul, Centrul Vechi, Calea Victoriei. Ziua sau seara, de la 300 €.', 'Ședință foto în București pentru cupluri, familii, prieteni și turiști: Ateneul, Centrul Vechi, Calea Victoriei. Ziua sau seara, cu date flexibile.'],
    en: ['A Bucharest photoshoot for couples, families, friends and visitors: the Athenaeum, the Old Town, Calea Victoriei. Day or night, from €300.', 'A Bucharest photoshoot for couples, families, friends and visitors: the Athenaeum, the Old Town, Calea Victoriei. Day or night, with flexible dates.'],
  },
  2: {
    ro: ['Video de prezentare firmă în București: scenariu, filmare și montaj, cu variante pentru social media. Primul montaj în 7 zile. De la 900 €.', 'Video de prezentare firmă în București: scenariu, filmare și montaj, cu variante pentru social media. Primul montaj în 7 zile.'],
    en: ['Company presentation videos in Bucharest: script, filming and edit, plus versions for social media. First cut in 7 working days. From €900.', 'Company presentation videos in Bucharest: script, filming and edit, plus versions for social media. First cut in 7 working days.'],
  },
  4: {
    ro: ['Fotograf pentru conferințe, lansări și team building în București și Ilfov, cu poze editate în aceeași zi și portrete de echipă la birou. De la 450 €.', 'Fotograf pentru conferințe, lansări și team building în București și Ilfov, cu poze editate în aceeași zi și portrete de echipă la birou.'],
    en: ['Photographer for conferences, launches and team building in Bucharest and Ilfov, with same-day edited photos and office team headshots. From €450.', 'Photographer for conferences, launches and team building in Bucharest and Ilfov, with same-day edited photos and office team headshots.'],
  },
  5: {
    ro: ['Fotografie de produs în București: packshot-uri pe fundal alb pentru magazinul online și eMAG, plus imagini lifestyle. Până la 10 produse de la 300 €.', 'Fotografie de produs în București: packshot-uri pe fundal alb pentru magazinul online și eMAG, plus imagini lifestyle pentru Instagram și reclame.'],
    en: ['Product photography in Bucharest: white-background packshots for your online shop and marketplaces, plus lifestyle images. Up to 10 products from €300.', 'Product photography in Bucharest: white-background packshots for your online shop and marketplaces, plus lifestyle images for Instagram and ads.'],
  },
  6: {
    ro: ['Fotograf și videograf de botez în București și Ilfov: slujba fără bliț, nașii, familia și petrecerea, în fotografii și film. Pachete de la 450 €.', 'Fotograf și videograf de botez în București și Ilfov: slujba fără bliț, nașii, familia și petrecerea, în fotografii și film. Date flexibile.'],
    en: ['Christening photographer and videographer in Bucharest and Ilfov: the service without flash, godparents, family and the party in photos and film. From €450.', 'Christening photographer and videographer in Bucharest and Ilfov: the service without flash, godparents, family and the party in photos and film. Flexible dates.'],
  },
}

type Faq = { question: string; answer: string }
/** Matched by the exact old question; the question and the answer are both replaced. Keys are only labels. */
const FAQS: Record<string, Partial<Record<Locale, { oldQuestion: string; next: Faq }>>> = {
  '6b1092e25439721efed8b020': {
    ro: {
      oldQuestion: 'Cât costă un video de prezentare a firmei în București?',
      next: {
        question: 'Ce variante de video de prezentare a firmei realizați?',
        answer: 'Lucrăm pe trei niveluri: un pachet pentru social media (o jumătate de zi de filmare, 5 video-uri verticale), un film de prezentare de 60–90 de secunde cu scenariu și o zi întreagă de filmare, și campanii de mai multe zile. Le adaptăm după numărul de locații, actori și variantele de care aveți nevoie.',
      },
    },
    en: {
      oldQuestion: 'How much does a company presentation video cost in Bucharest?',
      next: {
        question: 'What kinds of company presentation video do you make?',
        answer: 'We work on three levels: a social media package (half a day of filming, 5 vertical videos), a 60–90 second presentation film with a script and a full day of filming, and multi-day campaigns. We tailor each one to the number of locations, actors and versions you need.',
      },
    },
  },
  '6b1092e25439721efed8b02d': {
    ro: {
      oldQuestion: 'Cât costă un fotograf pentru un eveniment corporate în București?',
      next: {
        question: 'Ce include fotografia la un eveniment corporate?',
        answer: 'O jumătate de zi înseamnă 4 ore și peste 150 de fotografii editate. O zi întreagă înseamnă 8 ore, peste 300 de fotografii, o selecție livrată în aceeași zi și licență comercială. Facem și zile de portrete de echipă la birou, pentru până la 60 de persoane.',
      },
    },
    en: {
      oldQuestion: 'How much does a corporate event photographer cost in Bucharest?',
      next: {
        question: 'What is included in corporate event photography?',
        answer: 'Half a day is 4 hours and 150+ edited photos. A full day is 8 hours, 300+ photos, same-day selects and a commercial licence. We also run team headshot days at your office for up to 60 people.',
      },
    },
  },
  '6b1092e25439721efed8b03a': {
    ro: {
      oldQuestion: 'Cât costă fotografia de produs în București?',
      next: {
        question: 'Ce pachete de fotografie de produs aveți?',
        answer: 'Starter: până la 10 produse, câte 3 unghiuri, pe fundal alb. Catalog: până la 40 de produse, plus 10 fotografii lifestyle. Campanie: decoruri stilizate și model. Toate pot fi adaptate catalogului vostru.',
      },
    },
    en: {
      oldQuestion: 'How much does product photography cost in Bucharest?',
      next: {
        question: 'What product photography packages do you offer?',
        answer: 'Starter: up to 10 products, 3 angles each, on white. Catalogue: up to 40 products plus 10 lifestyle photos. Campaign: styled sets and a model. Each one can be tailored to your catalogue.',
      },
    },
  },
  '6b1092e25439721efed8b046': {
    ro: {
      oldQuestion: 'Cât costă un fotograf de botez în București?',
      next: {
        question: 'Ce pachete de botez aveți?',
        answer: 'Foto: 3 ore, slujba și portretele de familie, peste 200 de fotografii editate. Foto + video: 5 ore, slujba și petrecerea, plus un film de 3–4 minute. Ziua completă: de la pregătirile de acasă până la tort.',
      },
    },
    en: {
      oldQuestion: 'How much does a christening photographer cost in Bucharest?',
      next: {
        question: 'What christening packages do you offer?',
        answer: 'Photo: 3 hours, the service and family portraits, 200+ edited photos. Photo + video: 5 hours, the service and the party, plus a 3–4 minute film. Full day: from getting ready at home to the cake.',
      },
    },
  },
}

const GENERAL_FAQ: Record<Locale, { oldQuestion: string; next: Faq }> = {
  ro: {
    oldQuestion: 'Cât este avansul și cum îl pot plăti?',
    next: {
      question: 'Cum rezerv o ședință?',
      answer: 'Trimiteți o cerere de rezervare pe site sau pe WhatsApp, cu serviciul, data (poate fi flexibilă) și ce vă doriți. Confirmăm personal fiecare rezervare, de obicei în aceeași zi.',
    },
  },
  en: {
    oldQuestion: 'How much is the deposit and how do I pay it?',
    next: {
      question: 'How do I book a session?',
      answer: 'Send a booking request on the website or on WhatsApp with the service, your date (it can be flexible) and what you have in mind. We confirm every booking personally, usually the same day.',
    },
  },
}

const payload = await getPayload({ config })
const report: string[] = []
const locales: Locale[] = ['ro', 'en']

for (const locale of locales) {
  const ids = [...new Set([...Object.keys(EXCERPTS), ...Object.keys(SEO)].map(Number))]
  for (const id of ids) {
    const doc = await payload.findByID({ collection: 'services', id, locale, depth: 0, fallbackLocale: false }).catch(() => null)
    if (!doc) {
      report.push(`[${locale}] service ${id}: not found, skipped`)
      continue
    }
    const data: Record<string, unknown> = {}
    const ex = EXCERPTS[id]?.[locale]
    if (ex) {
      if (doc.excerpt === ex[0]) data.excerpt = ex[1]
      else if (doc.excerpt !== ex[1]) report.push(`[${locale}] ${doc.slug} summary was edited since, left alone: ${doc.excerpt}`)
    }
    const seo = SEO[id]?.[locale]
    if (seo) {
      if (doc.seo?.description === seo[0]) data.seo = { ...doc.seo, description: seo[1] }
      else if (doc.seo?.description !== seo[1]) report.push(`[${locale}] ${doc.slug} Google description was edited since, left alone: ${doc.seo?.description}`)
    }
    let faqsChanged = false
    const faqs = (doc.faqs ?? []).map((f) => {
      // Matched by the exact old question (row ids differ between databases).
      const change = Object.values(FAQS).find((c) => c[locale]?.oldQuestion === f.question)?.[locale]
      if (!change) return f
      faqsChanged = true
      return { ...f, ...change.next }
    })
    if (faqsChanged) data.faqs = faqs
    if (Object.keys(data).length === 0) continue
    report.push(`[${locale}] ${doc.slug}: ${Object.keys(data).join(', ')}${DRY ? ' (dry run)' : ''}`)
    if (!DRY) await payload.update({ collection: 'services', id, locale, data, depth: 0 })
  }

  const settings = await payload.findGlobal({ slug: 'site-settings', locale, depth: 0, fallbackLocale: false })
  const g = GENERAL_FAQ[locale]
  let changed = false
  const generalFaqs = (settings.generalFaqs ?? []).map((f) => {
    if (f.question !== g.oldQuestion) return f
    changed = true
    return { ...f, ...g.next }
  })
  if (changed) {
    report.push(`[${locale}] site settings: deposit FAQ → "${g.next.question}"${DRY ? ' (dry run)' : ''}`)
    if (!DRY) await payload.updateGlobal({ slug: 'site-settings', locale, data: { generalFaqs }, depth: 0 })
  } else if (!(settings.generalFaqs ?? []).some((f) => f.question === g.next.question)) {
    report.push(`[${locale}] site settings: deposit FAQ not found, nothing changed`)
  }
}

console.log(report.length ? report.join('\n') : 'Nothing to change.')
process.exit(0)
