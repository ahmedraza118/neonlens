/**
 * Creates the seasonal "winter & Christmas photoshoot in Bucharest" blog post as an unpublished
 * DRAFT (Romanian + English). The owner reviews it in /admin → Posts, swaps the cover for a real
 * winter photo and publishes it there.
 *
 *   DRY=1 npm run content:winter   → prints what would be created
 *   npm run content:winter         → creates the draft (skips if the slug already exists)
 *
 * Prices quoted are the Bucharest photoshoot packages (service 7) at the time of writing.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

type T = { ro: string; en: string }
type Block = { h2: T } | { p: T }
const h2 = (ro: string, en: string): Block => ({ h2: { ro, en } })
const p = (ro: string, en: string): Block => ({ p: { ro, en } })

const slug: T = { ro: 'sedinta-foto-iarna-craciun-bucuresti', en: 'winter-christmas-photoshoot-bucharest' }
const title: T = {
  ro: 'Ședință foto de iarnă și de Crăciun în București: locuri, idei și prețuri',
  en: 'Winter & Christmas photoshoot in Bucharest: locations, ideas and prices',
}
const excerpt: T = {
  ro: 'Unde să faceți o ședință foto de iarnă în București, la ce oră e lumina cea mai frumoasă, ce să purtați și cât costă. Pentru familii, cupluri și turiști.',
  en: 'Where to have a winter photoshoot in Bucharest, when the light is best, what to wear and what it costs. For families, couples and visitors.',
}

const body: Block[] = [
  p(
    'O ședință foto de iarnă în București durează de obicei între o oră și trei ore și costă de la 300 € la Lumenza. Cele mai frumoase locuri în decembrie sunt Piața Constituției cu Târgul de Crăciun, Calea Victoriei și Centrul Vechi cu luminițele de sărbători, iar dacă ninge, parcurile Herăstrău și Cișmigiu sau Palatul Mogoșoaia. Lucrăm în română și engleză, așa că ședința e potrivită și pentru turiștii aflați în vizită.',
    'A winter photoshoot in Bucharest usually lasts one to three hours and starts at €300 with Lumenza. The best spots in December are Piața Constituției with the Christmas Market, Calea Victoriei and the Old Town with their holiday lights, and, when it snows, Herăstrău and Cișmigiu parks or Mogoșoaia Palace. We work in English and Romanian, so the session suits visitors to the city too.',
  ),
  h2('Cele mai frumoase locuri pentru o ședință foto de iarnă', 'The best places for a winter photoshoot'),
  p(
    'Târgul de Crăciun din Piața Constituției: căsuțele de lemn, bradul mare și luminile din fața Palatului Parlamentului fac fundaluri calde, mai ales după apus. Ajungeți devreme în serile din weekend, când piața se aglomerează.',
    'The Christmas Market in Piața Constituției: wooden stalls, the big tree and the lights in front of the Palace of the Parliament make warm backdrops, especially after sunset. Arrive early on weekend evenings, when the square gets busy.',
  ),
  p(
    'Calea Victoriei și Ateneul Român: luminițele de pe bulevard și clădirile istorice arată elegant seara. Este traseul nostru preferat pentru cupluri și pentru vizitatorii care vor să aibă în fotografii Bucureștiul clasic.',
    'Calea Victoriei and the Romanian Athenaeum: the lights along the avenue and the historic buildings look elegant in the evening. It is our favourite route for couples and for visitors who want classic Bucharest in their photos.',
  ),
  p(
    'Centrul Vechi: străzile înguste, Hanul lui Manuc, Biserica Stavropoleos și vitrinele decorate dau fotografii cu atmosferă. Dimineața devreme e liniște; seara e mai multă lumină și mai multă lume.',
    'The Old Town: narrow streets, Manuc’s Inn, Stavropoleos Church and the decorated shop windows give atmospheric photos. Early morning is quiet; evenings have more lights and more people.',
  ),
  p(
    'Când ninge: parcurile Herăstrău (Regele Mihai I) și Cișmigiu, sau Palatul Mogoșoaia, la 15 kilometri de oraș, sunt cele mai frumoase. Zăpada nu stă mult în București, așa că păstrăm o zi de rezervă și vă anunțăm dacă prognoza arată ninsoare.',
    'When it snows: Herăstrău (King Michael I) and Cișmigiu parks, or Mogoșoaia Palace 15 km from the city, look their best. Snow rarely lasts long in Bucharest, so we keep a backup day and let you know when snow is forecast.',
  ),
  h2('La ce oră e cea mai bună lumină iarna', 'When the light is best in winter'),
  p(
    'În decembrie soarele apune în jurul orei 16:30, așa că lumina caldă de după-amiază ține puțin. Ne place să începem cu aproximativ o oră înainte de apus și să continuăm după, când se aprind luminițele: în aceeași ședință aveți și fotografii în lumină naturală, și fotografii de seară.',
    'In December the sun sets around 4:30 pm, so the warm afternoon light is short. We like to start about an hour before sunset and carry on after it, when the lights come on: one session gives you both daylight photos and evening photos.',
  ),
  h2('Ce să purtați', 'What to wear'),
  p(
    'Paltoane, fulare și căciuli în culori calde sau neutre (crem, camel, roșu închis, verde închis) arată bine lângă luminile de Crăciun. Evitați logo-urile mari și hainele foarte subțiri: o ședință de iarnă înseamnă mult timp afară, iar zâmbetele naturale vin mai ușor când nu vă e frig. Pentru copii, mănuși și un termos cu ceai cald fac minuni.',
    'Coats, scarves and hats in warm or neutral colours (cream, camel, deep red, dark green) look great next to Christmas lights. Avoid big logos and very thin clothes: a winter shoot means time outdoors, and natural smiles come easier when you are warm. For children, gloves and a flask of hot tea work wonders.',
  ),
  h2('Cât costă o ședință foto de iarnă', 'What a winter photoshoot costs'),
  p(
    'Ședințele de iarnă folosesc aceleași pachete ca ședințele foto în București: Mini, o oră într-o singură zonă, de la 300 €; Plimbare prin oraș, două ore și două-trei locuri, de la 450 €; De la apus la noapte, trei ore cu lumina de seară, de la 650 €. Prețul include editarea fotografiilor și galeria online. Pentru detalii, vedeți pagina de prețuri sau scrieți-ne.',
    'Winter sessions use the same packages as our Bucharest photoshoots: Mini, one hour in one area, from €300; City walk, two hours and two or three spots, from €450; Sunset to night, three hours with the evening lights, from €650. The price includes photo editing and an online gallery. See the pricing page for details, or message us.',
  ),
  h2('Pentru turiști: ședință foto de vacanță în București', 'For visitors: a holiday photoshoot in Bucharest'),
  p(
    'Dacă vizitați Bucureștiul de sărbători, vă putem întâlni la hotel sau în Centrul Vechi și vă ghidăm prin cele mai frumoase locuri, fără să pierdeți timp căutând unde să mergeți. Vorbim engleză, iar ședința e potrivită pentru cupluri, familii, cereri în căsătorie sau călători singuri.',
    'If you are visiting Bucharest over the holidays, we can meet you at your hotel or in the Old Town and guide you through the best spots, so you don’t waste time working out where to go. We speak English, and the session suits couples, families, proposals and solo travellers.',
  ),
]

const faqs: Array<{ question: T; answer: T }> = [
  {
    question: { ro: 'Ce facem dacă plouă sau e foarte frig?', en: 'What if it rains or is very cold?' },
    answer: {
      ro: 'Mutăm ședința gratuit într-o altă zi, sau o facem în locuri acoperite precum pasajele din Centrul Vechi. Pentru ger, scurtăm pauzele în aer liber și lucrăm pe porțiuni.',
      en: 'We move the session to another day free of charge, or shoot in covered spots such as the Old Town passages. In very cold weather we keep the outdoor stretches short.',
    },
  },
  {
    question: { ro: 'Se poate face ședința la Târgul de Crăciun?', en: 'Can we shoot at the Christmas Market?' },
    answer: {
      ro: 'Da. Pentru mai puțină aglomerație recomandăm o zi lucrătoare, la începutul serii.',
      en: 'Yes. For smaller crowds we recommend a weekday, early in the evening.',
    },
  },
  {
    question: { ro: 'În cât timp primim fotografiile?', en: 'How soon do we get the photos?' },
    answer: {
      ro: 'Primiți fotografiile editate într-o galerie online. Pentru turiști putem livra mai repede, înainte de plecare; spuneți-ne data la rezervare.',
      en: 'You receive the edited photos in an online gallery. For visitors we can deliver faster, before you leave; tell us your departure date when you book.',
    },
  },
  {
    question: { ro: 'Vorbiți engleză?', en: 'Do you speak English?' },
    answer: { ro: 'Da, lucrăm în română și engleză.', en: 'Yes, we work in English and Romanian.' },
  },
]

const seo = {
  title: { ro: 'Ședință foto de iarnă și Crăciun în București | Lumenza', en: 'Winter & Christmas Photoshoot in Bucharest | Lumenza' },
  description: {
    ro: 'Ședință foto de iarnă în București: Târgul de Crăciun, Calea Victoriei, Centrul Vechi. Ce să purtați, cea mai bună oră și prețuri de la 300 €.',
    en: 'Winter photoshoot in Bucharest: the Christmas Market, Calea Victoriei, the Old Town. What to wear, the best time and prices from €300.',
  },
}

const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const lexical = (blocks: Block[], locale: 'ro' | 'en') => ({
  root: {
    type: 'root',
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    children: blocks.map((b) =>
      'h2' in b
        ? { type: 'heading', tag: 'h2', children: [text(b.h2[locale])], direction: 'ltr', format: '', indent: 0, version: 1 }
        : { type: 'paragraph', children: [text(b.p[locale])], direction: 'ltr', format: '', indent: 0, version: 1, textFormat: 0, textStyle: '' },
    ),
  },
})

const DRY = process.env.DRY === '1'
const payload = await getPayload({ config })
const ctx = { disableRevalidate: true }

const existing = await payload.find({ collection: 'posts', locale: 'ro', where: { slug: { equals: slug.ro } }, draft: true, depth: 0, limit: 1 })
if (existing.docs.length) {
  console.log(`Post already exists (id ${existing.docs[0].id}); nothing to do.`)
  process.exit(0)
}

const shared = {
  category: 'guides',
  coverImage: 65, // placeholder: replace with a real winter photo before publishing
  relatedServices: [7, 1],
  relatedLocation: 1,
  author: 'Lumenza',
}
const dataFor = (locale: 'ro' | 'en', faqIds?: Array<string | null | undefined>) => ({
  ...shared,
  title: title[locale],
  slug: slug[locale],
  excerpt: excerpt[locale],
  content: lexical(body, locale),
  faqs: faqs.map((f, i) => ({ ...(faqIds?.[i] ? { id: faqIds[i] } : {}), question: f.question[locale], answer: f.answer[locale] })),
  seo: { title: seo.title[locale], description: seo.description[locale] },
  _status: 'draft' as const,
})

if (DRY) {
  for (const l of ['ro', 'en'] as const) console.log(`[dry] ${l}: ${title[l]} → /blog/${slug[l]} · ${body.length} blocks, ${faqs.length} FAQs`)
  process.exit(0)
}

const created = (await payload.create({ collection: 'posts', locale: 'ro', draft: true, context: ctx, depth: 0, data: dataFor('ro') as never })) as unknown as {
  id: number
  faqs?: Array<{ id?: string | null }>
}
await payload.update({
  collection: 'posts',
  id: created.id,
  locale: 'en',
  draft: true,
  context: ctx,
  depth: 0,
  data: dataFor('en', (created.faqs ?? []).map((f) => f.id)) as never,
})
console.log(`Draft post ${created.id} created: /blog/${slug.ro} · /en/blog/${slug.en}`)
process.exit(0)
