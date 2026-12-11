import type { Locale } from '@/i18n/config'

/**
 * Copy for the landing page for visitors and tourists (/en/vacation-photographer-bucharest,
 * /fotograf-vacanta-bucuresti). Prices and packages are not here: they come from the
 * Bucharest photoshoot service in the CMS, so they stay in step with the rest of the site.
 */
export type VisitorsCopy = {
  metaTitle: string
  metaDescription: string
  crumb: string
  eyebrow: string
  h1: string
  lead: string
  whatsappCta: string
  whatsappText: string
  datesCta: string
  intro: string[]
  whyEyebrow: string
  whyTitle: string
  why: Array<{ title: string; text: string }>
  spotsEyebrow: string
  spotsTitle: string
  spots: Array<{ title: string; text: string }>
  packagesEyebrow: string
  packagesTitle: string
  packagesIntro: string
  stepsEyebrow: string
  stepsTitle: string
  steps: Array<{ title: string; text: string }>
  tipsEyebrow: string
  tipsTitle: string
  tips: Array<{ title: string; text: string }>
  moreLink: string
  faqHeading: string
  faqs: Array<{ question: string; answer: string }>
  inquiryHeading: string
  inquiryMessage: string
}

const en: VisitorsCopy = {
  metaTitle: 'Vacation Photographer in Bucharest for Tourists & Couples',
  metaDescription:
    'Visiting Bucharest? Book a vacation photoshoot with a local photographer: Old Town, Athenaeum, Calea Victoriei. In English, every day 8:00–22:00.',
  crumb: 'Vacation photographer',
  eyebrow: 'For visitors to Bucharest',
  h1: 'Vacation photographer in Bucharest',
  lead: 'A relaxed photo walk through the most beautiful corners of Bucharest with a local photographer who speaks English. Your trip, in real photos, not selfies.',
  whatsappCta: 'Message us on WhatsApp',
  whatsappText: 'Hi Lumenza! We are visiting Bucharest and would like a vacation photoshoot. Our dates are: ',
  datesCta: 'See packages',
  intro: [
    'Travelling to Bucharest as a couple, with family or with friends? We meet you in the city centre and walk you through the places that photograph best: the Romanian Athenaeum, Calea Victoriei, the Old Town passages, Stavropoleos and the city parks. You do not need to know where to go or how to pose: we guide you the whole way, in English.',
    'It is the easiest way to bring home photos of all of you together, from honeymoons and anniversaries to surprise proposals, family trips, birthdays away from home or a simple city break. In winter, we also photograph the Christmas lights and the Christmas Market.',
  ],
  whyEyebrow: 'Why book a local photographer',
  whyTitle: 'Made for travellers',
  why: [
    { title: 'We speak English', text: 'The whole session, from the first message to the last photo, is in English. We are happy to suggest what to see and where to eat afterwards.' },
    { title: 'Open every day, 8:00–22:00', text: 'Sessions every day of the week, including weekends and public holidays, from early morning to the evening lights.' },
    { title: 'Messages answered 24/7', text: 'Write to us any time by WhatsApp, phone or email, from home or once you have landed.' },
    { title: 'Routes planned for you', text: 'We pick the spots and the right time for soft light and fewer crowds, so the session fits easily into your trip.' },
    { title: 'Photos while you are still travelling', text: 'On the longer packages you get a sneak peek within 48 hours, and every package ends in a private online gallery.' },
    { title: 'Flexible to your trip', text: 'From a one-hour mini session to a sunset-to-night walk. Tell us your dates, even if they are not fixed yet, and we plan around them.' },
  ],
  spotsEyebrow: 'Where we shoot',
  spotsTitle: 'The most photogenic places in Bucharest',
  spots: [
    { title: 'Romanian Athenaeum', text: 'The city’s most famous concert hall, with its columns and dome. A classic first stop.' },
    { title: 'Calea Victoriei', text: 'Bucharest’s grand old avenue, lined with palaces, cafés and Belle Époque façades.' },
    { title: 'The Old Town', text: 'Cobbled streets, Stavropoleos Monastery and the glass-roofed Macca-Villacrosse Passage.' },
    { title: 'Parks and villas', text: 'Cișmigiu Garden, King Michael I (Herăstrău) Park and the quiet villa streets of Cotroceni.' },
  ],
  packagesEyebrow: 'Packages',
  packagesTitle: 'Choose your photo walk',
  packagesIntro: 'Pick the photo walk that fits your trip and send a booking request. Your dates can be flexible.',
  stepsEyebrow: 'How it works',
  stepsTitle: 'Simple, even on a short trip',
  steps: [
    { title: 'Send your dates', text: 'Tell us when you are in Bucharest, how many of you there are and the style you like.' },
    { title: 'We plan the route', text: 'We suggest the spots, the time and a meeting point that is easy to reach.' },
    { title: 'The photo walk', text: 'We meet, walk and photograph. We guide you on where to stand and how to relax.' },
    { title: 'Your gallery', text: 'Your edited photos arrive in a private online gallery, ready to download and share.' },
  ],
  tipsEyebrow: 'Good to know',
  tipsTitle: 'Tips for your session',
  tips: [
    { title: 'Best time of day', text: 'Early morning for empty streets, the hour before sunset for warm light, or the evening for city lights.' },
    { title: 'What to wear', text: 'Comfortable shoes for walking and colours that go well together. Avoid big logos.' },
    { title: 'Winter visits', text: 'Bucharest is cold from December to February. We plan shorter stops and warm breaks, and the Christmas lights look beautiful.' },
    { title: 'If it rains', text: 'We move the session to another day at no cost or use covered spots such as the city-centre passages.' },
  ],
  moreLink: 'More about our Bucharest photoshoots',
  faqHeading: 'Questions from visitors',
  faqs: [
    { question: 'Do you speak English?', answer: 'Yes. We work in English and Romanian, and the whole session is guided in English.' },
    { question: 'How far in advance should we book?', answer: 'As soon as you know your dates, especially for weekends and the Christmas season. If your trip is soon, message us on WhatsApp and we will check what we can fit in.' },
    { question: 'When are you available?', answer: 'Every day from 8:00 to 22:00, including weekends and public holidays. You can message us 24/7 by WhatsApp, phone or email.' },
    { question: 'Where do we meet?', answer: 'We agree a meeting point in the city centre that is easy to reach from your hotel, usually near the first location of your route.' },
    { question: 'Can you photograph a surprise proposal?', answer: 'Yes. We agree the spot and the signal in advance, stay discreetly out of sight to capture the moment, then take a few portraits together.' },
    { question: 'How do we book?', answer: 'Send a booking request online or on WhatsApp with your dates (they can be flexible) and what you have in mind. We confirm everything personally, usually the same day.' },
    { question: 'What if it rains?', answer: 'We move the session to another day at no cost, or choose covered spots such as the city-centre passages.' },
  ],
  inquiryHeading: 'Planning a trip to Bucharest?',
  inquiryMessage: 'We are visiting Bucharest and would like a vacation photoshoot. Our dates are: ',
}

const ro: VisitorsCopy = {
  metaTitle: 'Fotograf de vacanță în București pentru turiști și cupluri',
  metaDescription:
    'Ședință foto de vacanță în București pentru turiști: Centrul Vechi, Ateneul, Calea Victoriei. În engleză sau română, zilnic între 8:00 și 22:00.',
  crumb: 'Fotograf de vacanță',
  eyebrow: 'Pentru cei care vizitează Bucureștiul',
  h1: 'Fotograf de vacanță în București',
  lead: 'O plimbare foto relaxată prin cele mai frumoase locuri din București, cu un fotograf local care vorbește engleză. Vacanța voastră în fotografii reale, nu în selfie-uri.',
  whatsappCta: 'Scrie-ne pe WhatsApp',
  whatsappText: 'Bună, Lumenza! Vizităm Bucureștiul și am vrea o ședință foto de vacanță. Datele noastre sunt: ',
  datesCta: 'Vezi pachetele',
  intro: [
    'Veniți în București în cuplu, cu familia sau cu prietenii? Ne întâlnim în centru și vă plimbăm prin locurile care arată cel mai bine în fotografii: Ateneul Român, Calea Victoriei, pasajele din Centrul Vechi, Stavropoleos și parcurile orașului. Nu trebuie să știți unde să mergeți sau cum să pozați: vă ghidăm tot timpul, în română sau în engleză.',
    'Este cel mai simplu mod de a pleca acasă cu fotografii în care sunteți toți împreună: luna de miere, o aniversare, o cerere în căsătorie surpriză, o vacanță în familie sau un city break. Iarna fotografiem și luminile și Târgul de Crăciun.',
  ],
  whyEyebrow: 'De ce un fotograf local',
  whyTitle: 'Gândit pentru turiști',
  why: [
    { title: 'Vorbim engleză', text: 'Toată ședința, de la primul mesaj la ultima fotografie, poate fi în engleză. Vă recomandăm cu plăcere și ce să vizitați sau unde să mâncați după.' },
    { title: 'Deschis zilnic, 8:00–22:00', text: 'Ședințe în fiecare zi a săptămânii, inclusiv în weekend și de sărbători, de dimineața devreme până seara, printre lumini.' },
    { title: 'Răspundem non-stop', text: 'Scrieți-ne oricând pe WhatsApp, la telefon sau pe email, de acasă sau după ce ați aterizat.' },
    { title: 'Traseu planificat pentru voi', text: 'Alegem locurile și ora potrivită pentru lumină bună și mai puțină aglomerație, ca ședința să se potrivească ușor în vacanță.' },
    { title: 'Fotografii cât sunteți încă în vacanță', text: 'La pachetele mai lungi primiți o previzualizare în 48 de ore, iar fiecare pachet se încheie cu o galerie online privată.' },
    { title: 'Flexibili după vacanța voastră', text: 'De la o mini-ședință de o oră până la o plimbare de la apus până seara. Spuneți-ne datele, chiar dacă nu sunt fixe, și ne adaptăm.' },
  ],
  spotsEyebrow: 'Unde fotografiem',
  spotsTitle: 'Cele mai fotogenice locuri din București',
  spots: [
    { title: 'Ateneul Român', text: 'Cea mai cunoscută sală de concerte a orașului, cu coloane și cupolă. Prima oprire clasică.' },
    { title: 'Calea Victoriei', text: 'Marele bulevard vechi al Bucureștiului, cu palate, cafenele și fațade Belle Époque.' },
    { title: 'Centrul Vechi', text: 'Străzi pietruite, Mănăstirea Stavropoleos și Pasajul Macca-Villacrosse, cu acoperiș de sticlă.' },
    { title: 'Parcuri și vile', text: 'Grădina Cișmigiu, Parcul Regele Mihai I (Herăstrău) și străzile liniștite cu vile din Cotroceni.' },
  ],
  packagesEyebrow: 'Pachete',
  packagesTitle: 'Alegeți plimbarea foto',
  packagesIntro: 'Alegeți plimbarea foto potrivită și trimiteți o cerere de rezervare. Datele pot fi flexibile.',
  stepsEyebrow: 'Cum funcționează',
  stepsTitle: 'Simplu, chiar și într-o vizită scurtă',
  steps: [
    { title: 'Trimiteți datele', text: 'Spuneți-ne când sunteți în București, câți sunteți și ce stil vă place.' },
    { title: 'Planificăm traseul', text: 'Vă propunem locurile, ora și un punct de întâlnire ușor de găsit.' },
    { title: 'Plimbarea foto', text: 'Ne întâlnim, ne plimbăm și fotografiem. Vă ghidăm unde să stați și cum să vă relaxați.' },
    { title: 'Galeria voastră', text: 'Fotografiile editate ajung într-o galerie online privată, gata de descărcat și de distribuit.' },
  ],
  tipsEyebrow: 'Bine de știut',
  tipsTitle: 'Sfaturi pentru ședință',
  tips: [
    { title: 'Momentul zilei', text: 'Dimineața devreme pentru străzi goale, ora dinainte de apus pentru lumină caldă sau seara pentru luminile orașului.' },
    { title: 'Ce să purtați', text: 'Încălțăminte comodă pentru mers și culori care se potrivesc între ele. Evitați logourile mari.' },
    { title: 'Vizite iarna', text: 'Din decembrie până în februarie e frig în București. Facem opriri mai scurte și pauze la cald, iar luminile de Crăciun arată superb.' },
    { title: 'Dacă plouă', text: 'Mutăm ședința în altă zi, fără cost, sau alegem locuri acoperite, cum sunt pasajele din centru.' },
  ],
  moreLink: 'Mai multe despre ședințele foto în București',
  faqHeading: 'Întrebări de la turiști',
  faqs: [
    { question: 'Vorbiți engleză?', answer: 'Da. Lucrăm în română și în engleză, iar toată ședința poate fi ghidată în engleză.' },
    { question: 'Cu cât timp înainte să rezervăm?', answer: 'Cât mai repede după ce vă știți datele, mai ales pentru weekend și perioada Crăciunului. Dacă vizita e curând, scrieți-ne pe WhatsApp și verificăm ce putem programa.' },
    { question: 'Când sunteți disponibili?', answer: 'În fiecare zi, între 8:00 și 22:00, inclusiv în weekend și de sărbători. Ne puteți scrie non-stop pe WhatsApp, la telefon sau pe email.' },
    { question: 'Unde ne întâlnim?', answer: 'Stabilim un punct de întâlnire în centru, ușor de găsit de la hotelul vostru, de obicei lângă primul loc de pe traseu.' },
    { question: 'Puteți fotografia o cerere în căsătorie surpriză?', answer: 'Da. Stabilim dinainte locul și semnalul, stăm discret deoparte ca să surprindem momentul, apoi facem câteva portrete împreună.' },
    { question: 'Cum rezervăm?', answer: 'Trimiteți o cerere de rezervare online sau pe WhatsApp, cu datele voastre (pot fi flexibile) și ce vă doriți. Confirmăm totul personal, de obicei în aceeași zi.' },
    { question: 'Ce se întâmplă dacă plouă?', answer: 'Mutăm ședința în altă zi, fără cost, sau alegem locuri acoperite, cum sunt pasajele din centru.' },
  ],
  inquiryHeading: 'Planificați o vizită în București?',
  inquiryMessage: 'Vizităm Bucureștiul și am vrea o ședință foto de vacanță. Datele noastre sunt: ',
}

export const visitorsCopy: Record<Locale, VisitorsCopy> = { en, ro }

/** CMS id of the Bucharest photoshoot service whose packages and photos this page shows. */
export const VISITORS_SERVICE_ID = 7
