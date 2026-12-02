/**
 * SAMPLE testimonials for LOCAL testing only: shows how reviews look on the site (reviews page,
 * service pages, stars, review schema) before real client reviews exist.
 *
 *   npm run db:copy-live && npm run sample:testimonials   → writes into ./neonlens-live-copy.db
 *
 * Refuses to run against the live database: invented reviews must never be published (EU/ANPC
 * rules and Google's review policies). Replace them with real client words before going live.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

if (!process.env.DATABASE_URL?.startsWith('file:')) {
  console.error('Refusing to run: DATABASE_URL is not a local file. Sample reviews must never reach the live site.')
  process.exit(1)
}

type T = { ro: string; en: string }
type Sample = { name: string; role: T; quote: T; rating: number; date: string; service: string; featured?: boolean; source?: 'google' | 'direct' | 'facebook' }

const samples: Sample[] = [
  {
    name: 'Andreea M.', service: 'sedinta-foto-familie-portret', rating: 5, date: '2026-10-12', featured: true,
    role: { ro: 'Ședință foto de familie, Herăstrău', en: 'Family photoshoot, Herăstrău Park' },
    quote: {
      ro: 'Am avut ședința foto de familie în Herăstrău cu doi copii mici care nu stau o secundă locului. Nu ne-a cerut nicio poză rigidă, i-a lăsat să se joace și a prins exact momentele pe care le voiam. Preview-ul a venit în trei zile, iar galeria completă e superbă.',
      en: 'We had our family photoshoot in Herăstrău with two toddlers who never sit still. No stiff poses at all: they let the kids play and caught exactly the moments we wanted. The sneak peek came in three days and the full gallery is beautiful.',
    },
  },
  {
    name: 'James & Laura', service: 'sedinta-foto-bucuresti', rating: 5, date: '2026-09-21', featured: true, source: 'google',
    role: { ro: 'Ședință foto în București, turiști din Marea Britanie', en: 'Bucharest photoshoot, visitors from the UK' },
    quote: {
      ro: 'Am rezervat o plimbare foto de două ore prin București în vacanță: Ateneul, Calea Victoriei și Centrul Vechi. Totul în engleză, foarte relaxat, plus recomandări de restaurante. Fotografiile sunt cel mai frumos suvenir din călătorie.',
      en: 'We booked a two-hour photo walk in Bucharest on holiday: the Athenaeum, Calea Victoriei and the Old Town. All in English, very relaxed, plus restaurant tips. The photos are the best souvenir from our trip.',
    },
  },
  {
    name: 'Ioana P.', service: 'fotograf-aniversari-petreceri', rating: 5, date: '2026-08-30', featured: true,
    role: { ro: 'Petrecere de ziua copilului, București', en: "Kid's birthday party, Bucharest" },
    quote: {
      ro: 'Fotograf pentru ziua de naștere a fiicei noastre: discret, răbdător cu cei mici și fără bliț în ochii lor. Am primit peste 200 de fotografii și un link pe care l-am trimis tuturor părinților. Cea mai bună decizie pentru petrecere.',
      en: "Photographer for our daughter's birthday: discreet, patient with the little ones and no flash in their faces. We got over 200 photos and one link we sent to all the parents. The best decision for the party.",
    },
  },
  {
    name: 'Restaurant Casa Verde', service: 'fotografie-restaurante-hoteluri', rating: 5, date: '2026-07-15', source: 'direct',
    role: { ro: 'Fotografie de restaurant și meniu, Floreasca', en: 'Restaurant and menu photography, Floreasca' },
    quote: {
      ro: 'Am refăcut toate fotografiile pentru meniu, Google și Glovo într-o singură dimineață, înainte de deschidere. Interioarele arată ca în realitate, iar preparatele sunt apetisante. Comenzile online au crescut vizibil după ce am schimbat pozele.',
      en: 'We redid every photo for our menu, Google and Glovo in one morning before opening. The interiors look true to life and the dishes look delicious. Online orders went up noticeably after we changed the photos.',
    },
  },
  {
    name: 'Galeria Atelier 35', service: 'fotograf-expozitii-evenimente-culturale', rating: 5, date: '2026-06-05', source: 'direct',
    role: { ro: 'Vernisaj expoziție foto, București', en: 'Photo exhibition opening, Bucharest' },
    quote: {
      ro: 'Fotograf pentru vernisaj care înțelege spațiul expozițional: culori fidele ale lucrărilor, cadre largi ale sălii și portrete ale artiștilor. Selecția pentru presă a ajuns a doua zi dimineață, exact cum am promis jurnaliștilor.',
      en: 'An opening-night photographer who understands an exhibition space: true colours of the work, wide views of the room and portraits of the artists. The press selects arrived the next morning, just as we had promised journalists.',
    },
  },
  {
    name: 'Mihai și Ana', service: 'sedinta-foto-bucuresti', rating: 5, date: '2026-05-18',
    role: { ro: 'Cerere în căsătorie surpriză, Cișmigiu', en: 'Surprise proposal, Cișmigiu Park' },
    quote: {
      ro: 'Am organizat o cerere în căsătorie surpriză în Cișmigiu. Fotograful a stat ascuns, a prins momentul în care am îngenuncheat și reacția ei, apoi ne-a făcut portrete pe pod. Ana nu a bănuit nimic.',
      en: 'I planned a surprise proposal in Cișmigiu. The photographer stayed hidden, caught the moment I knelt and her reaction, then took portraits of us on the bridge. Ana suspected nothing.',
    },
  },
  {
    name: 'Cristina D.', service: 'fotograf-aniversari-petreceri', rating: 4, date: '2026-04-26', source: 'facebook',
    role: { ro: 'Petrecere aniversară 40 de ani, Corbeanca', en: '40th birthday party, Corbeanca' },
    quote: {
      ro: 'Petrecere de 40 de ani în grădină, la Corbeanca. Fotografiile de la apus sunt minunate și au prins toți invitații. Singurul minus: aș fi vrut mai multe portrete de grup la final, dar am învățat să le cer din timp.',
      en: '40th birthday garden party in Corbeanca. The sunset photos are wonderful and every guest is in them. The only thing: I would have liked more group shots at the end, but now I know to ask in advance.',
    },
  },
  {
    name: 'Elena și Radu', service: 'sedinta-foto-familie-portret', rating: 5, date: '2026-12-01',
    role: { ro: 'Ședință foto de Crăciun în familie', en: 'Christmas family photoshoot' },
    quote: {
      ro: 'Ședința foto de Crăciun a fost o seară de poveste: luminițe, pături și ciocolată caldă. Fotografiile au devenit felicitarea noastră de sărbători, iar bunicii le-au printat pe toate.',
      en: 'The Christmas photoshoot was a magical evening: fairy lights, blankets and hot chocolate. The photos became our holiday card, and the grandparents printed every one.',
    },
  },
  {
    name: 'Bogdan T.', service: 'fotograf-evenimente-corporate', rating: 5, date: '2026-03-14', source: 'google',
    role: { ro: 'Conferință corporate, Pipera', en: 'Corporate conference, Pipera' },
    quote: {
      ro: 'Fotograf pentru conferința noastră din Pipera, plus portrete de echipă în pauză. Am primit o selecție în aceeași zi pentru LinkedIn și galeria completă în câteva zile. Profesionist și ușor de lucrat cu el.',
      en: 'Photographer for our conference in Pipera, plus team headshots during the break. We got same-day selects for LinkedIn and the full gallery within a few days. Professional and easy to work with.',
    },
  },
  {
    name: 'Familia Popescu', service: 'fotograf-botez', rating: 5, date: '2026-02-22',
    role: { ro: 'Botez, biserică în București', en: 'Christening, church in Bucharest' },
    quote: {
      ro: 'Fotograf și video la botezul băiețelului nostru: fără bliț în biserică, foarte respectuos cu preotul și atent la fiecare moment al slujbei. Filmul scurt ne aduce lacrimi de fiecare dată.',
      en: "Photo and video at our son's christening: no flash in church, very respectful of the priest and attentive to every moment of the service. The short film brings tears to our eyes every time.",
    },
  },
  {
    name: 'Shop Natura', service: 'fotografie-produs', rating: 5, date: '2026-01-30', source: 'direct',
    role: { ro: 'Fotografie de produs pentru magazin online', en: 'Product photography for an online shop' },
    quote: {
      ro: 'Packshot-uri pe fundal alb pentru tot catalogul și câteva imagini lifestyle pentru Instagram. Culori corecte și fișiere gata de urcat pe eMAG. Ne-au ajutat și cu ordinea în care să fotografiem produsele.',
      en: 'White-background packshots for the whole catalogue and a few lifestyle images for Instagram. Accurate colours and files ready to upload to eMAG. They also helped us plan the order of the shoot.',
    },
  },
  {
    name: 'Sofia R.', service: 'fotograf-aniversari-petreceri', rating: 5, date: '2026-07-02',
    role: { ro: 'Ședință foto de absolvire, Mogoșoaia', en: 'Graduation photoshoot, Mogoșoaia' },
    quote: {
      ro: 'Ședința foto de absolvire la Palatul Mogoșoaia, cu robă și toc, singură și apoi cu prietenele. Ne-au spus la ce oră e mai puțin aglomerat și s-au ocupat de taxa de acces. Fotografii superbe.',
      en: 'Graduation photoshoot at Mogoșoaia Palace in cap and gown, on my own and then with friends. They told us the quietest time to go and arranged the access fee. Gorgeous photos.',
    },
  },
]

const payload = await getPayload({ config })
const existing = await payload.find({ collection: 'testimonials', limit: 200, depth: 0 })
for (const doc of existing.docs) await payload.delete({ collection: 'testimonials', id: doc.id, context: { disableRevalidate: true } })

for (const s of samples) {
  const service = (await payload.find({ collection: 'services', where: { slug: { equals: s.service } }, locale: 'ro', limit: 1, depth: 0 })).docs[0]
  const created = await payload.create({
    collection: 'testimonials',
    locale: 'ro',
    context: { disableRevalidate: true },
    data: { name: s.name, role: s.role.ro, quote: s.quote.ro, rating: s.rating, date: new Date(s.date).toISOString(), service: service?.id, source: s.source ?? 'google', featured: Boolean(s.featured) },
  })
  await payload.update({ collection: 'testimonials', id: created.id, locale: 'en', context: { disableRevalidate: true }, data: { role: s.role.en, quote: s.quote.en } })
}
console.log(`Sample testimonials written to the LOCAL copy: ${samples.length}`)
process.exit(0)
