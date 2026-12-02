/**
 * Rewrites the three wedding blog posts for the services Lumenza offers now (Dec 2026).
 * Same posts (ids 1–3), new titles, URLs, text, FAQs, covers and related services.
 *
 *   DRY=1 npm run content:posts   → prints what would change
 *   npm run content:posts         → backs up the three posts, then applies
 *
 * Prices quoted match the service packages in the CMS at the time of writing.
 */
import config from '@payload-config'
import fs from 'fs/promises'
import path from 'path'
import { getPayload } from 'payload'

type T = { ro: string; en: string }
type Block = { h2: T } | { p: T }
const h2 = (ro: string, en: string): Block => ({ h2: { ro, en } })
const p = (ro: string, en: string): Block => ({ p: { ro, en } })

type PostCopy = {
  id: number
  slug: T
  title: T
  excerpt: T
  category: string
  coverImage: number
  relatedServices: number[]
  relatedLocation: number | null
  body: Block[]
  faqs: Array<{ question: T; answer: T }>
  seo: { title: T; description: T }
}

const posts: PostCopy[] = [
  {
    id: 1,
    slug: { ro: 'cat-costa-sedinta-foto-bucuresti', en: 'photoshoot-cost-bucharest' },
    title: { ro: 'Cât costă o ședință foto în București? (prețuri 2026)', en: 'How much does a photoshoot cost in Bucharest? (2026 prices)' },
    excerpt: {
      ro: 'Cât costă o ședință foto de cuplu, de familie sau în oraș în București în 2026, ce influențează prețul și ce să verificați înainte să rezervați.',
      en: 'What a couple, family or city photoshoot costs in Bucharest in 2026, what affects the price and what to check before you book.',
    },
    category: 'pricing',
    coverImage: 65,
    relatedServices: [7, 1],
    relatedLocation: 1,
    body: [
      p(
        'Una dintre primele întrebări pe care le primim este „cât costă o ședință foto?”. Răspunsul depinde de trei lucruri: cât durează ședința, câte locații vizităm și câte fotografii editate primiți. Mai jos vă explicăm cum se formează prețul și cât costă ședințele foto Lumenza în 2026, ca să puteți compara ofertele corect.',
        'One of the first questions we get is "how much does a photoshoot cost?". The answer depends on three things: how long the session lasts, how many locations we visit and how many edited photos you receive. Below we explain how the price is built and what Lumenza photoshoots cost in 2026, so you can compare quotes fairly.',
      ),
      h2('Ce influențează prețul unei ședințe foto', 'What affects the price of a photoshoot'),
      p(
        'Durata este cel mai important factor: o ședință de o oră într-o singură zonă costă mai puțin decât o plimbare de trei ore de la apus până seara. Contează apoi numărul de locații, pentru că drumul dintre ele face parte din timpul fotografului. Al treilea factor este editarea: fiecare fotografie livrată este aleasă, corectată la culoare și retușată, iar asta durează adesea mai mult decât ședința în sine.',
        "Duration is the biggest factor: a one-hour session in one area costs less than a three-hour walk from sunset into the night. Next comes the number of locations, because travel between them is part of the photographer's time. The third factor is editing: every delivered photo is selected, colour-corrected and retouched, which often takes longer than the session itself.",
      ),
      p(
        'Alte lucruri care pot schimba prețul sunt taxele de acces în anumite locuri (de exemplu, unele palate și grădini cer o taxă pentru fotografie profesională), adăugarea unui videograf și produsele tipărite, precum albumele.',
        'Other things that can change the price are access fees at some locations (some palaces and gardens charge for professional photography), adding a videographer and printed products such as albums.',
      ),
      h2('Cât costă o ședință foto în oraș', 'What a city photoshoot costs'),
      p(
        'O ședință foto în București pentru cupluri, prieteni sau turiști pornește de la 300 € pentru o oră într-o singură zonă, cu peste 30 de fotografii editate. Varianta cea mai aleasă este plimbarea de două ore prin 2–3 locuri emblematice, precum Ateneul Român, Calea Victoriei și Centrul Vechi, la 450 €. Pentru o seară întreagă, de la apus până la luminile orașului, prețul este de 650 €.',
        'A Bucharest photoshoot for couples, friends or visitors starts at €300 for one hour in one area, with 30+ edited photos. The most popular option is a two-hour walk through 2–3 landmarks such as the Romanian Athenaeum, Calea Victoriei and the Old Town, at €450. For a whole evening, from sunset to the city lights, the price is €650.',
      ),
      h2('Cât costă o ședință foto de familie', 'What a family photoshoot costs'),
      p(
        'Ședințele foto de familie au nevoie de mai mult timp de pregătire și de mai multă răbdare în ziua fotografierii, mai ales cu copii mici. Pachetele noastre de familie și portret pornesc de la 1.200 € și includ ajutor cu alegerea locației, a orei potrivite pentru lumină și a ținutelor. Pachetul foto + video adaugă un film scurt de familie de 1–2 minute.',
        'Family photoshoots need more preparation and more patience on the day, especially with young children. Our family and portrait packages start at €1,200 and include help choosing the location, the right time for the light and outfits. The photo + video package adds a short 1–2 minute family film.',
      ),
      h2('Cum să comparați corect ofertele', 'How to compare quotes fairly'),
      p(
        'Când primiți mai multe oferte, comparați același lucru: câte ore, câte fotografii editate, în cât timp le primiți și dacă sunt incluse deplasarea și galeria online. Uitați-vă la galerii complete, nu doar la cele mai bune zece fotografii de pe Instagram, și întrebați dacă primiți fotografiile la rezoluție completă, gata de print.',
        'When you get several quotes, compare like with like: how many hours, how many edited photos, how soon you receive them and whether travel and an online gallery are included. Look at full galleries, not just the best ten photos on Instagram, and ask whether you get full-resolution files ready to print.',
      ),
      h2('Ce este inclus la Lumenza', "What's included at Lumenza"),
      p(
        'Fiecare ședință foto include planificarea traseului sau a locației, fotografii editate în rezoluție completă și o galerie online privată din care le puteți descărca și distribui. Nu percepem taxă de deplasare în București și în județul Ilfov. Prețurile actualizate și calculatorul de ofertă sunt pe pagina de prețuri.',
        'Every photoshoot includes planning the route or location, full-resolution edited photos and a private online gallery to download and share them. There is no travel fee in Bucharest or Ilfov County. Current prices and the quote calculator are on our pricing page.',
      ),
    ],
    faqs: [
      { question: { ro: 'Câte fotografii primim la o ședință foto de o oră?', en: 'How many photos do we get from a one-hour session?' }, answer: { ro: 'La o ședință de o oră primiți de obicei peste 30 de fotografii editate, în funcție de ritmul ședinței și de numărul de persoane.', en: 'A one-hour session usually gives you 30+ edited photos, depending on the pace and the number of people.' } },
      { question: { ro: 'Există taxă de deplasare în București?', en: 'Is there a travel fee in Bucharest?' }, answer: { ro: 'Nu. Deplasarea este inclusă în tot Bucureștiul și în județul Ilfov.', en: 'No. Travel is included across Bucharest and Ilfov County.' } },
    ],
    seo: {
      title: { ro: 'Cât costă o ședință foto în București? Prețuri 2026', en: 'How Much Does a Photoshoot Cost in Bucharest? 2026' },
      description: {
        ro: 'Prețuri 2026 pentru ședințe foto de cuplu, de familie și în oraș în București: ce influențează costul, ce este inclus și cum comparați ofertele.',
        en: '2026 prices for couple, family and city photoshoots in Bucharest: what affects the cost, what is included and how to compare quotes.',
      },
    },
  },
  {
    id: 2,
    slug: { ro: 'cat-costa-fotograf-aniversare-petrecere-bucuresti', en: 'birthday-party-photographer-cost-bucharest' },
    title: { ro: 'Cât costă un fotograf pentru aniversare sau petrecere în București?', en: 'How much does a birthday or party photographer cost in Bucharest?' },
    excerpt: {
      ro: 'Prețuri 2026 pentru un fotograf la ziua de naștere, petrecerea copiilor sau o petrecere privată în București, plus cum alegeți câte ore vă trebuie.',
      en: "2026 prices for a photographer at a birthday, a kids' party or a private party in Bucharest, plus how to work out how many hours you need.",
    },
    category: 'pricing',
    coverImage: 139,
    relatedServices: [8],
    relatedLocation: 1,
    body: [
      p(
        'O petrecere trece repede, iar cei care o organizează rareori apar în fotografii. De aceea tot mai multe familii și grupuri de prieteni aleg un fotograf pentru aniversări, petreceri pentru copii, petreceri surpriză sau absolviri. Iată cât costă în București în 2026 și cum alegeți varianta potrivită.',
        'A party goes by fast, and the people who organise it rarely appear in the photos. That is why more families and groups of friends book a photographer for birthdays, kids\' parties, surprise parties and graduations. Here is what it costs in Bucharest in 2026 and how to choose the right option.',
      ),
      h2('Câte ore de fotografiere vă trebuie', 'How many hours of coverage you need'),
      p(
        'Pentru petrecerea unui copil sau o aniversare acasă, trei ore sunt de obicei suficiente: sosirea invitaților, jocurile, tortul și câteva portrete de grup. Pentru o petrecere de seară într-un restaurant sau o grădină, cinci ore acoperă totul, de la primele toasturi până la dans. Spuneți-ne programul și vă recomandăm cât timp are sens.',
        "For a child's party or a birthday at home, three hours are usually enough: guest arrivals, games, the cake and a few group photos. For an evening party at a restaurant or garden, five hours cover everything from the first toasts to the dancing. Send us the schedule and we will recommend what makes sense.",
      ),
      h2('Prețurile noastre în 2026', 'Our prices in 2026'),
      p(
        'Pachetul de bază, de 800 €, include trei ore de fotografiere, peste 150 de fotografii editate, portrete de grup și o galerie online pe care o puteți trimite tuturor invitaților. Pentru o seară completă, de cinci ore, cu peste 300 de fotografii și preview în 48 de ore, prețul este de 1.100 €. Dacă vreți și un film scurt al serii, pachetul foto + video costă 1.600 €.',
        'The basic package, at €800, includes three hours of coverage, 150+ edited photos, group photos and an online gallery you can send to all your guests. For a full five-hour evening with 300+ photos and a 48-hour sneak peek, the price is €1,100. If you also want a short film of the evening, the photo + video package is €1,600.',
      ),
      h2('Petreceri pentru copii', "Kids' parties"),
      p(
        'La petrecerile pentru copii lucrăm fără bliț puternic în fața celor mici și fotografiem jocul, nu doar momentul tortului. Copiii se obișnuiesc repede cu noi când nu le cerem să pozeze, iar fotografiile ies mai naturale.',
        "At kids' parties we avoid harsh flash in the children's faces and photograph the play, not just the cake moment. Children get used to us quickly when we don't ask them to pose, and the photos come out more natural.",
      ),
      h2('Petreceri surpriză și evenimente restrânse', 'Surprise parties and small events'),
      p(
        'Pentru o petrecere surpriză ne coordonăm cu organizatorul, ajungem înaintea sărbătoritului și suntem pregătiți pentru momentul în care intră pe ușă. La evenimentele restrânse în aer liber folosim lumina apusului pentru portrete de grup și cadre spontane.',
        'For a surprise party we coordinate with the organiser, arrive before the guest of honour and are ready for the moment they walk in. At small outdoor events we use the sunset light for group portraits and candid shots.',
      ),
      h2('Cum rezervați', 'How to book'),
      p(
        'Trimiteți-ne data, locul și numărul aproximativ de invitați prin formularul de contact sau pe WhatsApp. Vă răspundem în 24 de ore cu disponibilitatea și o ofertă. Deplasarea în București și Ilfov este inclusă.',
        'Send us the date, the venue and the approximate number of guests through the contact form or on WhatsApp. We reply within 24 hours with availability and a quote. Travel in Bucharest and Ilfov is included.',
      ),
    ],
    faqs: [
      { question: { ro: 'Câte fotografii primim de la o petrecere?', en: 'How many photos do we get from a party?' }, answer: { ro: 'În medie 50–60 de fotografii editate pe oră, în funcție de ritmul petrecerii și de numărul de invitați.', en: 'On average 50–60 edited photos per hour, depending on the pace of the party and the number of guests.' } },
      { question: { ro: 'Pot invitații să descarce fotografiile?', en: 'Can guests download the photos?' }, answer: { ro: 'Da. Primiți un singur link către galeria online, pe care îl puteți trimite tuturor invitaților.', en: 'Yes. You get one link to the online gallery that you can send to all your guests.' } },
    ],
    seo: {
      title: { ro: 'Cât costă un fotograf la aniversare în București?', en: 'Birthday & Party Photographer Cost in Bucharest' },
      description: {
        ro: 'Prețuri 2026 pentru un fotograf la ziua de naștere, petrecerea copiilor sau o petrecere privată în București: de la 800 € pentru 3 ore, cu galerie pentru invitați.',
        en: "2026 prices for a birthday, kids' party or private party photographer in Bucharest: from €800 for 3 hours, with a gallery for your guests.",
      },
    },
  },
  {
    id: 3,
    slug: { ro: 'locuri-sedinta-foto-bucuresti-ilfov', en: 'best-photoshoot-locations-bucharest-ilfov' },
    title: { ro: 'Cele mai frumoase locuri pentru o ședință foto în București și Ilfov', en: 'The best places for a photoshoot in Bucharest and Ilfov' },
    excerpt: {
      ro: 'Locurile noastre preferate pentru ședințe foto în București și Ilfov: Ateneul, Centrul Vechi, parcurile orașului, Palatul Mogoșoaia, Snagov și Corbeanca.',
      en: 'Our favourite photoshoot spots in Bucharest and Ilfov: the Athenaeum, the Old Town, the city parks, Mogoșoaia Palace, Snagov and Corbeanca.',
    },
    category: 'venues',
    coverImage: 97,
    relatedServices: [7, 1],
    relatedLocation: 3,
    body: [
      p(
        'Locul potrivit face jumătate din fotografie. Bucureștiul și Ilfovul au de toate: clădiri istorice, pasaje acoperite, parcuri cu lacuri, palate și păduri, toate la mai puțin de o oră de centru. Iată locurile la care ne întoarcem cel mai des pentru ședințe foto de cuplu, de familie și în oraș.',
        'The right place does half the work. Bucharest and Ilfov have it all: historic buildings, covered passages, lakeside parks, palaces and forests, all less than an hour from the centre. Here are the spots we return to most for couple, family and city photoshoots.',
      ),
      h2('Ateneul Român și Calea Victoriei', 'The Romanian Athenaeum and Calea Victoriei'),
      p(
        'Coloanele Ateneului, parcul din față și palatele de pe Calea Victoriei dau un aer elegant, clasic. Este alegerea noastră preferată pentru ședințe foto de cuplu și pentru turiștii care vor o amintire cu cel mai cunoscut simbol al orașului. Lumina este cea mai frumoasă dimineața devreme și cu o oră înainte de apus.',
        "The Athenaeum's columns, the park in front and the palaces on Calea Victoriei give an elegant, classic feel. It is our favourite choice for couple photoshoots and for visitors who want a souvenir with the city's best-known landmark. The light is best early in the morning and an hour before sunset.",
      ),
      h2('Centrul Vechi și Pasajul Macca-Villacrosse', 'The Old Town and Macca-Villacrosse Passage'),
      p(
        'Străzile pietruite, curtea Mănăstirii Stavropoleos și pasajul acoperit cu sticlă sunt perfecte pentru cadre urbane cu personalitate. Centrul Vechi este liniștit dimineața, înainte de ora 9, iar seara luminile teraselor dau o atmosferă caldă, potrivită pentru o ședință foto de seară.',
        'The cobbled streets, the Stavropoleos Monastery courtyard and the glass-roofed passage are perfect for urban frames with character. The Old Town is quiet in the morning before 9am, and in the evening the terrace lights give a warm atmosphere for a night photoshoot.',
      ),
      h2('Parcurile Cișmigiu și Herăstrău', 'Cișmigiu and Herăstrău parks'),
      p(
        'Pentru ședințe foto de familie cu copii, parcurile sunt cele mai comode: spațiu de joacă, umbră vara și alei frumoase. Cișmigiul este superb toamna, la jumătatea lui octombrie, iar Parcul Regele Mihai I (Herăstrău) are lacul, rozariul și grădina japoneză.',
        'For family photoshoots with children, parks are the easiest choice: room to play, shade in summer and beautiful paths. Cișmigiu is stunning in mid-October, and King Michael I (Herăstrău) Park has the lake, the rose garden and the Japanese garden.',
      ),
      h2('Palatul Mogoșoaia', 'Mogoșoaia Palace'),
      p(
        'La 20 de minute de oraș, palatul brâncovenesc din 1702, cu loggia și grădinile care coboară spre lac, este unul dintre cele mai fotogenice locuri din jurul Bucureștiului. Fotografia profesională în incintă poate presupune o taxă de acces, de care ne ocupăm din timp.',
        "Twenty minutes from the city, the 1702 Brâncovenesc palace, with its loggia and gardens sloping down to the lake, is one of the most photogenic places around Bucharest. Professional photography inside the complex may involve an access fee, which we arrange in advance.",
      ),
      h2('Snagov și Corbeanca', 'Snagov and Corbeanca'),
      p(
        'Pentru un aer de natură mergem spre nord. Snagovul are lacul, pădurea și apusuri spectaculoase vara, iar Corbeanca are câmpuri deschise și marginea pădurii, ideale pentru ședințe foto de familie relaxate, la ora de aur. Deplasarea în tot județul Ilfov este inclusă.',
        'For a nature feel we head north. Snagov has the lake, the forest and spectacular summer sunsets, while Corbeanca has open fields and the forest edge, ideal for relaxed golden-hour family photoshoots. Travel anywhere in Ilfov County is included.',
      ),
      h2('Cum alegem locul împreună', 'How we choose the place together'),
      p(
        'Înainte de ședință vă întrebăm ce stil vă place, câți ani au copiii și cât de mult vreți să vă plimbați. Apoi vă propunem un traseu și ora cu cea mai bună lumină și cu mai puțină aglomerație.',
        'Before the session we ask what style you like, how old the children are and how much you want to walk. Then we suggest a route and the time with the best light and the fewest crowds.',
      ),
    ],
    faqs: [
      { question: { ro: 'Care este cel mai bun moment al zilei pentru o ședință foto?', en: 'What is the best time of day for a photoshoot?' }, answer: { ro: 'Prima oră după răsărit și ultima oră înainte de apus. Lumina este caldă și blândă, iar locurile populare sunt mai puțin aglomerate.', en: 'The first hour after sunrise and the last hour before sunset. The light is warm and soft, and popular spots are less crowded.' } },
      { question: { ro: 'Putem combina două locații într-o singură ședință?', en: 'Can we combine two locations in one session?' }, answer: { ro: 'Da. Pachetele de două ore sau mai mult includ 2–3 locații apropiate, iar drumul dintre ele intră în timpul ședinței.', en: 'Yes. Packages of two hours or more include 2–3 nearby locations, and the trip between them is part of the session time.' } },
    ],
    seo: {
      title: { ro: 'Locuri pentru ședință foto în București și Ilfov', en: 'Best Photoshoot Locations in Bucharest & Ilfov' },
      description: {
        ro: 'Cele mai frumoase locuri pentru o ședință foto în București și Ilfov: Ateneul, Centrul Vechi, Cișmigiu, Herăstrău, Palatul Mogoșoaia, Snagov și Corbeanca.',
        en: 'The best photoshoot locations in Bucharest and Ilfov: the Athenaeum, the Old Town, Cișmigiu, Herăstrău, Mogoșoaia Palace, Snagov and Corbeanca.',
      },
    },
  },
]

const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const lexical = (blocks: Block[], locale: 'ro' | 'en') => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: blocks.map((b) =>
      'h2' in b
        ? { type: 'heading', tag: 'h2', children: [text(b.h2[locale])], direction: 'ltr', format: '', indent: 0, version: 1 }
        : { type: 'paragraph', children: [text(b.p[locale])], direction: 'ltr', format: '', indent: 0, version: 1, textFormat: 0, textStyle: '' },
    ),
  },
})

const DRY = process.env.DRY === '1'
const payload = await getPayload({ config })
const ctx = () => ({ disableRevalidate: true })

const backup: Record<string, unknown> = {}
for (const locale of ['ro', 'en'] as const) {
  backup[locale] = (await payload.find({ collection: 'posts', locale, where: { id: { in: posts.map((x) => x.id) } }, depth: 0, limit: 10, draft: true })).docs
}
if (!DRY) {
  const dir = path.resolve(process.cwd(), '.content-backups')
  await fs.mkdir(dir, { recursive: true })
  const file = path.join(dir, `posts-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  await fs.writeFile(file, JSON.stringify(backup, null, 1))
  console.log(`Backup written: ${file}`)
}

for (const post of posts) {
  let saved: { faqs?: Array<{ id?: string | null }> | null } | null = null
  for (const locale of ['ro', 'en'] as const) {
    const data = {
      title: post.title[locale],
      slug: post.slug[locale],
      excerpt: post.excerpt[locale],
      category: post.category,
      coverImage: post.coverImage,
      relatedServices: post.relatedServices,
      relatedLocation: post.relatedLocation,
      content: lexical(post.body, locale),
      faqs: post.faqs.map((f, i) => ({ id: saved?.faqs?.[i]?.id ?? undefined, question: f.question[locale], answer: f.answer[locale] })),
      seo: { title: post.seo.title[locale], description: post.seo.description[locale] },
      _status: 'published',
    }
    if (DRY) {
      console.log(`[dry] Post ${post.id} (${locale}): ${data.title} → /blog/${data.slug} · ${post.body.length} blocks, ${data.faqs.length} FAQs`)
      continue
    }
    saved = (await payload.update({ collection: 'posts', id: post.id, locale, context: ctx(), depth: 0, data: data as never })) as unknown as typeof saved
    console.log(`Post ${post.id} (${locale}): ${data.title}`)
  }
}
process.exit(0)
