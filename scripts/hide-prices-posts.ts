/**
 * Rewrites the journal posts that quoted prices so they carry none, to match
 * SHOW_PRICES = false in src/lib/site.ts. Slugs stay the same, so links and Google rankings keep working.
 *
 * Each change only applies when the current text is exactly the old text below, so anything the
 * owner has edited since is left alone and reported.
 *
 *   DRY=1 npm run prices:hide-posts   → shows what would change, writes nothing
 *   npm run prices:hide-posts         → applies (the local .env points at the LIVE database)
 */
import { getPayload } from 'payload'

import config from '@payload-config'

type Locale = 'ro' | 'en'
const DRY = process.env.DRY === '1'

type Pair = [old: string, next: string]
type PostEdit = {
  title?: Pair
  excerpt?: Pair
  seoTitle?: Pair
  seoDescription?: Pair
  /** Matched by the exact old text of a top-level paragraph or heading with a single text node. */
  blocks?: Pair[]
  /** Matched by the exact old question; the question and the answer are both replaced. */
  faqs?: { oldQuestion: string; question: string; answer: string }[]
}

const POSTS: Record<number, Partial<Record<Locale, PostEdit>>> = {
  // sedinta-foto-iarna-craciun-bucuresti / winter-christmas-photoshoot-bucharest (draft)
  6: {
    ro: {
      title: ['Ședință foto de iarnă și de Crăciun în București: locuri, idei și prețuri', 'Ședință foto de iarnă și de Crăciun în București: locuri, lumină și idei'],
      excerpt: [
        'Unde să faceți o ședință foto de iarnă în București, la ce oră e lumina cea mai frumoasă, ce să purtați și cât costă. Pentru familii, cupluri și turiști.',
        'Unde să faceți o ședință foto de iarnă în București, la ce oră e lumina cea mai frumoasă, ce să purtați și cât să dureze. Pentru familii, cupluri și turiști.',
      ],
      seoDescription: [
        'Ședință foto de iarnă în București: Târgul de Crăciun, Calea Victoriei, Centrul Vechi. Ce să purtați, cea mai bună oră și prețuri de la 300 €.',
        'Ședință foto de iarnă în București: Târgul de Crăciun, Calea Victoriei, Centrul Vechi. Ce să purtați, cea mai bună oră și cum se desfășoară ședința.',
      ],
      blocks: [
        [
          'O ședință foto de iarnă în București durează de obicei între o oră și trei ore și costă de la 300 € la Lumenza. Cele mai frumoase locuri în decembrie sunt Piața Constituției cu Târgul de Crăciun, Calea Victoriei și Centrul Vechi cu luminițele de sărbători, iar dacă ninge, parcurile Herăstrău și Cișmigiu sau Palatul Mogoșoaia. Lucrăm în română și engleză, așa că ședința e potrivită și pentru turiștii aflați în vizită.',
          'O ședință foto de iarnă în București durează de obicei între o oră și trei ore. Cele mai frumoase locuri în decembrie sunt Piața Constituției cu Târgul de Crăciun, Calea Victoriei și Centrul Vechi cu luminițele de sărbători, iar dacă ninge, parcurile Herăstrău și Cișmigiu sau Palatul Mogoșoaia. Lucrăm în română și engleză, așa că ședința e potrivită și pentru turiștii aflați în vizită.',
        ],
        ['Cât costă o ședință foto de iarnă', 'Cât durează o ședință foto de iarnă'],
        [
          'Ședințele de iarnă folosesc aceleași pachete ca ședințele foto în București: Mini, o oră într-o singură zonă, de la 300 €; Plimbare prin oraș, două ore și două-trei locuri, de la 450 €; De la apus la noapte, trei ore cu lumina de seară, de la 650 €. Prețul include editarea fotografiilor și galeria online. Pentru detalii, vedeți pagina de prețuri sau scrieți-ne.',
          'Puteți alege o oră într-o singură zonă, două ore cu două-trei locuri sau trei ore, de la apus până se aprind luminile orașului. Primiți fotografiile editate într-o galerie online. Spuneți-ne în cererea de rezervare ce vă doriți și când sunteți liberi, iar noi vă pregătim o ofertă potrivită.',
        ],
      ],
    },
    en: {
      title: ['Winter & Christmas photoshoot in Bucharest: locations, ideas and prices', 'Winter & Christmas photoshoot in Bucharest: locations, light and ideas'],
      excerpt: [
        'Where to have a winter photoshoot in Bucharest, when the light is best, what to wear and what it costs. For families, couples and visitors.',
        'Where to have a winter photoshoot in Bucharest, when the light is best, what to wear and how long it should last. For families, couples and visitors.',
      ],
      seoDescription: [
        'Winter photoshoot in Bucharest: the Christmas Market, Calea Victoriei, the Old Town. What to wear, the best time and prices from €300.',
        'Winter photoshoot in Bucharest: the Christmas Market, Calea Victoriei, the Old Town. What to wear, the best time and how the session works.',
      ],
      blocks: [
        [
          'A winter photoshoot in Bucharest usually lasts one to three hours and starts at €300 with Lumenza. The best spots in December are Piața Constituției with the Christmas Market, Calea Victoriei and the Old Town with their holiday lights, and, when it snows, Herăstrău and Cișmigiu parks or Mogoșoaia Palace. We work in English and Romanian, so the session suits visitors to the city too.',
          'A winter photoshoot in Bucharest usually lasts one to three hours. The best spots in December are Piața Constituției with the Christmas Market, Calea Victoriei and the Old Town with their holiday lights, and, when it snows, Herăstrău and Cișmigiu parks or Mogoșoaia Palace. We work in English and Romanian, so the session suits visitors to the city too.',
        ],
        ['What a winter photoshoot costs', 'How long a winter photoshoot takes'],
        [
          'Winter sessions use the same packages as our Bucharest photoshoots: Mini, one hour in one area, from €300; City walk, two hours and two or three spots, from €450; Sunset to night, three hours with the evening lights, from €650. The price includes photo editing and an online gallery. See the pricing page for details, or message us.',
          'Choose one hour in one area, two hours with two or three spots, or three hours from sunset until the city lights come on. You receive the edited photos in an online gallery. Tell us in your booking request what you have in mind and when you are free, and we will prepare an offer that fits.',
        ],
      ],
    },
  },
  // cat-costa-sedinta-foto-bucuresti / photoshoot-cost-bucharest
  1: {
    en: {
      title: ['How much does a photoshoot cost in Bucharest? (2026 prices)', 'How to plan a photoshoot in Bucharest: length, places and what you get'],
      excerpt: [
        'What a couple, family or city photoshoot costs in Bucharest in 2026, what affects the price and what to check before you book.',
        'How long a couple, family or city photoshoot in Bucharest should last, how many places to visit, what is included and what to check before you book.',
      ],
      seoTitle: ['How Much Does a Photoshoot Cost in Bucharest? 2026', 'How to Plan a Photoshoot in Bucharest (2026 Guide)'],
      seoDescription: [
        '2026 prices for couple, family and city photoshoots in Bucharest: what affects the cost, what is included and how to compare quotes.',
        'Planning a couple, family or city photoshoot in Bucharest: how long it should last, how many locations, what is included and how to choose a photographer.',
      ],
      blocks: [
        [
          'One of the first questions we get is "how much does a photoshoot cost?". The answer depends on three things: how long the session lasts, how many locations we visit and how many edited photos you receive. Below we explain how the price is built and what Lumenza photoshoots cost in 2026, so you can compare quotes fairly.',
          'One of the first questions we get is "how long should our photoshoot be?". The answer depends on three things: what you want to remember, how many places you want to see and how many edited photos you need. Below we explain how to plan a Lumenza photoshoot in 2026 and what to look for when you choose a photographer.',
        ],
        ['What affects the price of a photoshoot', 'What shapes a photoshoot'],
        [
          "Duration is the biggest factor: a one-hour session in one area costs less than a three-hour walk from sunset into the night. Next comes the number of locations, because travel between them is part of the photographer's time. The third factor is editing: every delivered photo is selected, colour-corrected and retouched, which often takes longer than the session itself.",
          'Duration is the biggest choice: a one-hour session in one area is relaxed and focused, while a three-hour walk can take you from sunset into the night. Next comes the number of locations, because travel between them is part of the session. The third part is editing: every delivered photo is selected, colour-corrected and retouched, which often takes longer than the session itself.',
        ],
        [
          'Other things that can change the price are access fees at some locations (some palaces and gardens charge for professional photography), adding a videographer and printed products such as albums.',
          'Other things to plan for are access rules at some locations (some palaces and gardens only allow professional photography with their permission), adding a videographer and printed products such as albums.',
        ],
        ['What a city photoshoot costs', 'City photoshoots: one, two or three hours'],
        [
          'A Bucharest photoshoot for couples, friends or visitors starts at €300 for one hour in one area, with 30+ edited photos. The most popular option is a two-hour walk through 2–3 landmarks such as the Romanian Athenaeum, Calea Victoriei and the Old Town, at €450. For a whole evening, from sunset to the city lights, the price is €650.',
          'A one-hour session in one area of Bucharest suits couples, friends or visitors with a busy day and gives you 30+ edited photos. The most popular option is a two-hour walk through 2–3 landmarks such as the Romanian Athenaeum, Calea Victoriei and the Old Town. For a whole evening, from sunset to the city lights, we plan three hours.',
        ],
        ['What a family photoshoot costs', 'Family photoshoots'],
        [
          'Family photoshoots need more preparation and more patience on the day, especially with young children. Our family and portrait packages start at €1,200 and include help choosing the location, the right time for the light and outfits. The photo + video package adds a short 1–2 minute family film.',
          'Family photoshoots need more preparation and more patience on the day, especially with young children. Our family and portrait packages include help choosing the location, the right time for the light and outfits. The photo + video package adds a short 1–2 minute family film.',
        ],
        ['How to compare quotes fairly', 'How to choose a photographer'],
        [
          'When you get several quotes, compare like with like: how many hours, how many edited photos, how soon you receive them and whether travel and an online gallery are included. Look at full galleries, not just the best ten photos on Instagram, and ask whether you get full-resolution files ready to print.',
          'When you compare photographers, compare like with like: how many hours, how many edited photos, how soon you receive them and whether travel and an online gallery are included. Look at full galleries, not just the best ten photos on Instagram, and ask whether you get full-resolution files ready to print.',
        ],
        [
          'Every photoshoot includes planning the route or location, full-resolution edited photos and a private online gallery to download and share them. There is no travel fee in Bucharest or Ilfov County. Current prices and the quote calculator are on our pricing page.',
          'Every photoshoot includes planning the route or location, full-resolution edited photos and a private online gallery to download and share them. Travel in Bucharest and Ilfov County is included. To book, send a booking request with your preferred date, or tell us your dates are flexible.',
        ],
      ],
    },
    ro: {
      title: ['Cât costă o ședință foto în București? (prețuri 2026)', 'Cum planificați o ședință foto în București: durată, locuri și ce primiți'],
      excerpt: [
        'Cât costă o ședință foto de cuplu, de familie sau în oraș în București în 2026, ce influențează prețul și ce să verificați înainte să rezervați.',
        'Cât să dureze o ședință foto de cuplu, de familie sau în oraș în București, câte locuri să vizitați, ce este inclus și ce să verificați înainte să rezervați.',
      ],
      seoTitle: ['Cât costă o ședință foto în București? Prețuri 2026', 'Cum planificați o ședință foto în București (ghid 2026)'],
      seoDescription: [
        'Prețuri 2026 pentru ședințe foto de cuplu, de familie și în oraș în București: ce influențează costul, ce este inclus și cum comparați ofertele.',
        'Cum planificați o ședință foto de cuplu, de familie sau în oraș în București: cât să dureze, câte locații, ce este inclus și cum alegeți fotograful.',
      ],
      blocks: [
        [
          'Una dintre primele întrebări pe care le primim este „cât costă o ședință foto?”. Răspunsul depinde de trei lucruri: cât durează ședința, câte locații vizităm și câte fotografii editate primiți. Mai jos vă explicăm cum se formează prețul și cât costă ședințele foto Lumenza în 2026, ca să puteți compara ofertele corect.',
          'Una dintre primele întrebări pe care le primim este „cât să dureze ședința foto?”. Răspunsul depinde de trei lucruri: ce vreți să păstrați ca amintire, câte locuri vreți să vedeți și câte fotografii editate vă trebuie. Mai jos vă explicăm cum planificați o ședință foto Lumenza în 2026 și la ce să fiți atenți când alegeți fotograful.',
        ],
        ['Ce influențează prețul unei ședințe foto', 'Ce contează la o ședință foto'],
        [
          'Durata este cel mai important factor: o ședință de o oră într-o singură zonă costă mai puțin decât o plimbare de trei ore de la apus până seara. Contează apoi numărul de locații, pentru că drumul dintre ele face parte din timpul fotografului. Al treilea factor este editarea: fiecare fotografie livrată este aleasă, corectată la culoare și retușată, iar asta durează adesea mai mult decât ședința în sine.',
          'Durata este cea mai importantă alegere: o ședință de o oră într-o singură zonă este relaxată și concentrată, iar o plimbare de trei ore vă poate duce de la apus până seara. Contează apoi numărul de locații, pentru că drumul dintre ele face parte din ședință. A treia parte este editarea: fiecare fotografie livrată este aleasă, corectată la culoare și retușată, iar asta durează adesea mai mult decât ședința în sine.',
        ],
        [
          'Alte lucruri care pot schimba prețul sunt taxele de acces în anumite locuri (de exemplu, unele palate și grădini cer o taxă pentru fotografie profesională), adăugarea unui videograf și produsele tipărite, precum albumele.',
          'Alte lucruri de planificat sunt regulile de acces în anumite locuri (de exemplu, unele palate și grădini permit fotografia profesională doar cu acordul lor), adăugarea unui videograf și produsele tipărite, precum albumele.',
        ],
        ['Cât costă o ședință foto în oraș', 'Ședința foto în oraș: una, două sau trei ore'],
        [
          'O ședință foto în București pentru cupluri, prieteni sau turiști pornește de la 300 € pentru o oră într-o singură zonă, cu peste 30 de fotografii editate. Varianta cea mai aleasă este plimbarea de două ore prin 2–3 locuri emblematice, precum Ateneul Român, Calea Victoriei și Centrul Vechi, la 450 €. Pentru o seară întreagă, de la apus până la luminile orașului, prețul este de 650 €.',
          'O ședință de o oră într-o singură zonă din București se potrivește cuplurilor, prietenilor sau turiștilor cu o zi plină și vă aduce peste 30 de fotografii editate. Varianta cea mai aleasă este plimbarea de două ore prin 2–3 locuri emblematice, precum Ateneul Român, Calea Victoriei și Centrul Vechi. Pentru o seară întreagă, de la apus până la luminile orașului, planificăm trei ore.',
        ],
        ['Cât costă o ședință foto de familie', 'Ședința foto de familie'],
        [
          'Ședințele foto de familie au nevoie de mai mult timp de pregătire și de mai multă răbdare în ziua fotografierii, mai ales cu copii mici. Pachetele noastre de familie și portret pornesc de la 1.200 € și includ ajutor cu alegerea locației, a orei potrivite pentru lumină și a ținutelor. Pachetul foto + video adaugă un film scurt de familie de 1–2 minute.',
          'Ședințele foto de familie au nevoie de mai mult timp de pregătire și de mai multă răbdare în ziua fotografierii, mai ales cu copii mici. Pachetele noastre de familie și portret includ ajutor cu alegerea locației, a orei potrivite pentru lumină și a ținutelor. Pachetul foto + video adaugă un film scurt de familie de 1–2 minute.',
        ],
        ['Cum să comparați corect ofertele', 'Cum alegeți fotograful'],
        [
          'Când primiți mai multe oferte, comparați același lucru: câte ore, câte fotografii editate, în cât timp le primiți și dacă sunt incluse deplasarea și galeria online. Uitați-vă la galerii complete, nu doar la cele mai bune zece fotografii de pe Instagram, și întrebați dacă primiți fotografiile la rezoluție completă, gata de print.',
          'Când comparați fotografi, comparați același lucru: câte ore, câte fotografii editate, în cât timp le primiți și dacă sunt incluse deplasarea și galeria online. Uitați-vă la galerii complete, nu doar la cele mai bune zece fotografii de pe Instagram, și întrebați dacă primiți fotografiile la rezoluție completă, gata de print.',
        ],
        [
          'Fiecare ședință foto include planificarea traseului sau a locației, fotografii editate în rezoluție completă și o galerie online privată din care le puteți descărca și distribui. Nu percepem taxă de deplasare în București și în județul Ilfov. Prețurile actualizate și calculatorul de ofertă sunt pe pagina de prețuri.',
          'Fiecare ședință foto include planificarea traseului sau a locației, fotografii editate în rezoluție completă și o galerie online privată din care le puteți descărca și distribui. Deplasarea în București și în județul Ilfov este inclusă. Pentru rezervare, trimiteți o cerere cu data preferată sau spuneți-ne că datele sunt flexibile.',
        ],
      ],
    },
  },

  // cat-costa-fotograf-aniversare-petrecere-bucuresti / birthday-party-photographer-cost-bucharest
  2: {
    en: {
      title: ['How much does a birthday or party photographer cost in Bucharest?', 'Birthday and party photographer in Bucharest: how many hours you need'],
      excerpt: [
        "2026 prices for a photographer at a birthday, a kids' party or a private party in Bucharest, plus how to work out how many hours you need.",
        "How to plan photos for a birthday, a kids' party or a private party in Bucharest: how many hours you need, what you get and how to book.",
      ],
      seoTitle: ['Birthday & Party Photographer Cost in Bucharest', 'Birthday & Party Photographer in Bucharest'],
      seoDescription: [
        "2026 prices for a birthday, kids' party or private party photographer in Bucharest: from €800 for 3 hours, with a gallery for your guests.",
        "Birthday, kids' party or private party photographer in Bucharest: how many hours you need, 150+ edited photos and an online gallery for your guests.",
      ],
      blocks: [
        [
          "A party goes by fast, and the people who organise it rarely appear in the photos. That is why more families and groups of friends book a photographer for birthdays, kids' parties, surprise parties and graduations. Here is what it costs in Bucharest in 2026 and how to choose the right option.",
          "A party goes by fast, and the people who organise it rarely appear in the photos. That is why more families and groups of friends book a photographer for birthdays, kids' parties, surprise parties and graduations. Here is how to plan it in Bucharest in 2026 and how to choose the right option.",
        ],
        ['Our prices in 2026', 'Our party packages'],
        [
          'The basic package, at €800, includes three hours of coverage, 150+ edited photos, group photos and an online gallery you can send to all your guests. For a full five-hour evening with 300+ photos and a 48-hour sneak peek, the price is €1,100. If you also want a short film of the evening, the photo + video package is €1,600.',
          'The basic package includes three hours of coverage, 150+ edited photos, group photos and an online gallery you can send to all your guests. For a full five-hour evening you get 300+ photos and a 48-hour sneak peek. If you also want a short film of the evening, choose the photo + video package.',
        ],
        [
          'Send us the date, the venue and the approximate number of guests through the contact form or on WhatsApp. We reply within 24 hours with availability and a quote. Travel in Bucharest and Ilfov is included.',
          'Send us a booking request with the date, the venue and the approximate number of guests, or message us on WhatsApp. We reply within 24 hours to confirm availability. Travel in Bucharest and Ilfov is included.',
        ],
      ],
    },
    ro: {
      title: ['Cât costă un fotograf pentru aniversare sau petrecere în București?', 'Fotograf pentru aniversare sau petrecere în București: câte ore vă trebuie'],
      excerpt: [
        'Prețuri 2026 pentru un fotograf la ziua de naștere, petrecerea copiilor sau o petrecere privată în București, plus cum alegeți câte ore vă trebuie.',
        'Cum planificați fotografiile la ziua de naștere, petrecerea copiilor sau o petrecere privată în București: câte ore vă trebuie, ce primiți și cum rezervați.',
      ],
      seoTitle: ['Cât costă un fotograf la aniversare în București?', 'Fotograf pentru aniversare și petrecere în București'],
      seoDescription: [
        'Cât costă un fotograf pentru aniversare sau petrecere în București în 2026: prețuri pe ore, ce primiți și cum alegeți pachetul potrivit.',
        'Fotograf pentru aniversare, petrecere pentru copii sau petrecere privată în București: câte ore vă trebuie, ce primiți și cum alegeți pachetul potrivit.',
      ],
      blocks: [
        [
          'O petrecere trece repede, iar cei care o organizează rareori apar în fotografii. De aceea tot mai multe familii și grupuri de prieteni aleg un fotograf pentru aniversări, petreceri pentru copii, petreceri surpriză sau absolviri. Iată cât costă în București în 2026 și cum alegeți varianta potrivită.',
          'O petrecere trece repede, iar cei care o organizează rareori apar în fotografii. De aceea tot mai multe familii și grupuri de prieteni aleg un fotograf pentru aniversări, petreceri pentru copii, petreceri surpriză sau absolviri. Iată cum o planificați în București în 2026 și cum alegeți varianta potrivită.',
        ],
        ['Prețurile noastre în 2026', 'Pachetele noastre pentru petreceri'],
        [
          'Pachetul de bază, de 800 €, include trei ore de fotografiere, peste 150 de fotografii editate, portrete de grup și o galerie online pe care o puteți trimite tuturor invitaților. Pentru o seară completă, de cinci ore, cu peste 300 de fotografii și preview în 48 de ore, prețul este de 1.100 €. Dacă vreți și un film scurt al serii, pachetul foto + video costă 1.600 €.',
          'Pachetul de bază include trei ore de fotografiere, peste 150 de fotografii editate, portrete de grup și o galerie online pe care o puteți trimite tuturor invitaților. Pentru o seară completă, de cinci ore, primiți peste 300 de fotografii și un preview în 48 de ore. Dacă vreți și un film scurt al serii, alegeți pachetul foto + video.',
        ],
        [
          'Trimiteți-ne data, locul și numărul aproximativ de invitați prin formularul de contact sau pe WhatsApp. Vă răspundem în 24 de ore cu disponibilitatea și o ofertă. Deplasarea în București și Ilfov este inclusă.',
          'Trimiteți-ne o cerere de rezervare cu data, locul și numărul aproximativ de invitați sau scrieți-ne pe WhatsApp. Vă răspundem în 24 de ore cu confirmarea disponibilității. Deplasarea în București și Ilfov este inclusă.',
        ],
      ],
    },
  },

  // brief-video-prezentare-firma-bucuresti / how-to-brief-company-video-bucharest
  4: {
    en: {
      excerpt: [
        'How to write a company video brief: a one-page template, the questions we will ask, what it costs and how to save time and budget.',
        'How to write a company video brief: a one-page template, the questions we will ask, how long it takes and how to save time.',
      ],
      seoDescription: [
        'How to write a company video brief: a one-page template, the questions we ask at the first meeting, and prices and timelines in Bucharest.',
        'How to write a company video brief: a one-page template, the questions we ask at the first meeting, and typical timelines in Bucharest.',
      ],
      blocks: [
        ['What it costs and how long it takes', 'What we make and how long it takes'],
        [
          'At Lumenza, a social package (half a day of filming, 5 vertical videos) costs €900, a 60–90 second presentation film with a script and a day of filming costs €2,500, and a multi-day campaign starts at €5,500. Brief to shoot usually takes 1–2 weeks, and the first cut arrives within 7 working days, with two rounds of changes included.',
          'At Lumenza we work on three levels: a social package (half a day of filming, 5 vertical videos), a 60–90 second presentation film with a script and a day of filming, and multi-day campaigns. Brief to shoot usually takes 1–2 weeks, and the first cut arrives within 7 working days, with two rounds of changes included.',
        ],
        [
          'Send us your brief, even an unfinished one, through the contact form: we reply within 24 hours with questions and a quote.',
          'Send us your brief, even an unfinished one, through the contact form: we reply within 24 hours with our questions and a plan for the shoot.',
        ],
      ],
      faqs: [
        {
          oldQuestion: 'How much does a company video cost in Bucharest?',
          question: 'What kinds of company video do you make?',
          answer: 'Three main formats: a package of short vertical videos for social media, a 60–90 second presentation film with a script, and multi-day campaigns. We tailor each one to your locations, your people and the versions you need.',
        },
      ],
    },
    ro: {
      excerpt: [
        'Cum scrieți brief-ul pentru un video de prezentare a firmei: un model pe o singură pagină, ce întrebări vă punem, cât costă și cum economisiți timp și buget.',
        'Cum scrieți brief-ul pentru un video de prezentare a firmei: un model pe o singură pagină, ce întrebări vă punem, cât durează și cum economisiți timp.',
      ],
      seoDescription: [
        'Cum scrieți brief-ul pentru un video de prezentare a firmei: model pe o pagină, întrebările de la prima întâlnire, prețuri și termene în București.',
        'Cum scrieți brief-ul pentru un video de prezentare a firmei: model pe o pagină, întrebările de la prima întâlnire și termenele obișnuite în București.',
      ],
      blocks: [
        ['Cât costă și cât durează', 'Ce realizăm și cât durează'],
        [
          'La Lumenza, un pachet social (o jumătate de zi de filmare, 5 video-uri verticale) costă 900 €, un film de prezentare de 60–90 de secunde cu scenariu și o zi de filmare costă 2.500 €, iar o campanie de mai multe zile pornește de la 5.500 €. De la brief la filmare trec de obicei 1–2 săptămâni, iar primul montaj vine în 7 zile lucrătoare, cu două runde de modificări incluse.',
          'La Lumenza lucrăm pe trei niveluri: un pachet social (o jumătate de zi de filmare, 5 video-uri verticale), un film de prezentare de 60–90 de secunde cu scenariu și o zi de filmare, și campanii de mai multe zile. De la brief la filmare trec de obicei 1–2 săptămâni, iar primul montaj vine în 7 zile lucrătoare, cu două runde de modificări incluse.',
        ],
        [
          'Trimiteți-ne brief-ul, chiar și incomplet, prin formularul de contact: vă răspundem în 24 de ore cu întrebări și o ofertă.',
          'Trimiteți-ne brief-ul, chiar și incomplet, prin formularul de contact: vă răspundem în 24 de ore cu întrebările noastre și un plan pentru filmare.',
        ],
      ],
      faqs: [
        {
          oldQuestion: 'Cât costă un video de prezentare a firmei în București?',
          question: 'Ce tipuri de video de prezentare a firmei realizați?',
          answer: 'Trei formate principale: un pachet de video-uri scurte, verticale, pentru social media, un film de prezentare de 60–90 de secunde cu scenariu și campanii de mai multe zile. Le adaptăm după locații, oamenii care apar și variantele de care aveți nevoie.',
        },
      ],
    },
  },

  // checklist-fotografie-produs-magazin-online / product-photography-checklist-bucharest
  5: {
    en: {
      seoDescription: [
        'What to prepare before a product photoshoot: the shot list, eMAG and Amazon rules, lifestyle images, file formats and prices in Bucharest.',
        'What to prepare before a product photoshoot: the shot list, eMAG and Amazon rules, lifestyle images, file formats and packages in Bucharest.',
      ],
      blocks: [
        ['What product photography costs at Lumenza', 'Product photography packages at Lumenza'],
        [
          'The Starter package costs €300 for up to 10 products, 3 angles each, on white. The Catalogue package costs €750 for up to 40 products plus 10 lifestyle photos, and a campaign with styled sets and a model starts at €1,600. Bring your products to our studio in Sector 1 or send them by courier.',
          'The Starter package covers up to 10 products, 3 angles each, on white. The Catalogue package covers up to 40 products plus 10 lifestyle photos, and campaigns add styled sets and a model. Bring your products to our studio in Sector 1 or send them by courier.',
        ],
      ],
      faqs: [
        {
          oldQuestion: 'How much does product photography cost in Bucharest?',
          question: 'What product photography packages do you offer?',
          answer: 'Starter, for up to 10 products with 3 angles each on white; Catalogue, for up to 40 products plus 10 lifestyle images; and campaigns with styled sets and a model.',
        },
      ],
    },
    ro: {
      seoDescription: [
        'Ce pregătiți înainte de o ședință de fotografie de produs: lista de cadre, cerințele eMAG și Amazon, imagini lifestyle, formate și prețuri în București.',
        'Ce pregătiți înainte de o ședință de fotografie de produs: lista de cadre, cerințele eMAG și Amazon, imagini lifestyle, formate și pachete în București.',
      ],
      blocks: [
        ['Cât costă fotografia de produs la Lumenza', 'Pachetele de fotografie de produs la Lumenza'],
        [
          'Pachetul Starter costă 300 € pentru până la 10 produse, cu 3 unghiuri fiecare, pe fundal alb. Pachetul Catalog costă 750 € pentru până la 40 de produse, plus 10 fotografii lifestyle, iar o campanie cu decoruri stilizate și model pornește de la 1.600 €. Aduceți produsele la studioul nostru din Sectorul 1 sau trimiteți-le prin curier.',
          'Pachetul Starter acoperă până la 10 produse, cu 3 unghiuri fiecare, pe fundal alb. Pachetul Catalog acoperă până la 40 de produse, plus 10 fotografii lifestyle, iar campaniile adaugă decoruri stilizate și un model. Aduceți produsele la studioul nostru din Sectorul 1 sau trimiteți-le prin curier.',
        ],
      ],
      faqs: [
        {
          oldQuestion: 'Cât costă fotografia de produs în București?',
          question: 'Ce pachete de fotografie de produs aveți?',
          answer: 'Starter, pentru până la 10 produse cu 3 unghiuri fiecare pe fundal alb; Catalog, pentru până la 40 de produse plus 10 imagini lifestyle; și campanii cu decoruri stilizate și model.',
        },
      ],
    },
  },
}

type LexNode = { type?: string; text?: string; children?: LexNode[] }

const payload = await getPayload({ config })
const report: string[] = []
const missed: string[] = []

for (const [idKey, byLocale] of Object.entries(POSTS)) {
  const id = Number(idKey)
  for (const [locale, edit] of Object.entries(byLocale) as [Locale, PostEdit][]) {
    // An unpublished draft keeps its latest text in the version history, so read and save it there.
    const saved = await payload.findByID({ collection: 'posts', id, depth: 0 }).catch(() => null)
    const draft = saved?._status === 'draft'
    const doc = await payload.findByID({ collection: 'posts', id, locale, depth: 0, fallbackLocale: false, draft }).catch(() => null)
    if (!doc) {
      missed.push(`post ${id} [${locale}]: not found`)
      continue
    }
    const data: Record<string, unknown> = {}
    const changed: string[] = []
    const label = `post ${id} [${locale}] ${doc.slug}`

    const field = (name: 'title' | 'excerpt', pair?: Pair) => {
      if (!pair) return
      if (doc[name] === pair[0]) {
        data[name] = pair[1]
        changed.push(name)
      } else if (doc[name] !== pair[1]) missed.push(`${label}: ${name} was edited, left alone`)
    }
    field('title', edit.title)
    field('excerpt', edit.excerpt)

    const seo = { ...(doc.seo ?? {}) } as Record<string, unknown>
    let seoChanged = false
    for (const [key, pair] of [['title', edit.seoTitle], ['description', edit.seoDescription]] as const) {
      if (!pair) continue
      if (seo[key] === pair[0]) {
        seo[key] = pair[1]
        seoChanged = true
        changed.push(`seo.${key}`)
      } else if (seo[key] !== pair[1]) missed.push(`${label}: seo.${key} was edited, left alone`)
    }
    if (seoChanged) data.seo = seo

    if (edit.blocks?.length) {
      const content = structuredClone(doc.content) as { root: LexNode }
      let n = 0
      for (const [oldText, nextText] of edit.blocks) {
        const block = content.root.children?.find((b) => b.children?.length === 1 && b.children[0].type === 'text' && b.children[0].text === oldText)
        if (block) {
          block.children![0].text = nextText
          n++
        } else if (!content.root.children?.some((b) => b.children?.[0]?.text === nextText)) {
          missed.push(`${label}: paragraph not found (edited?): "${oldText.slice(0, 60)}…"`)
        }
      }
      if (n) {
        data.content = content
        changed.push(`content (${n} paragraphs)`)
      }
    }

    if (edit.faqs?.length) {
      const faqs = ((doc.faqs ?? []) as { id?: string | null; question: string; answer: string }[]).map((f) => ({ ...f }))
      let n = 0
      for (const f of edit.faqs) {
        const row = faqs.find((r) => r.question === f.oldQuestion)
        if (row) {
          row.question = f.question
          row.answer = f.answer
          n++
        } else if (!faqs.some((r) => r.question === f.question)) missed.push(`${label}: FAQ "${f.oldQuestion}" not found`)
      }
      if (n) {
        data.faqs = faqs
        changed.push(`faqs (${n})`)
      }
    }

    if (!changed.length) continue
    report.push(`${label}: ${changed.join(', ')}${DRY ? ' (dry run)' : ''}`)
    if (!DRY) await payload.update({ collection: 'posts', id, locale, data: { ...data, _status: doc._status ?? 'published' }, depth: 0, draft })
  }
}

console.log(report.length ? report.join('\n') : 'Nothing to change.')
if (missed.length) console.log('\nLeft alone:\n' + missed.join('\n'))
process.exit(0)
