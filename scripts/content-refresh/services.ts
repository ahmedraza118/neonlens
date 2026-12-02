/**
 * Full Romanian + English copy for the five services that were half-renamed or English-only:
 * Portraits & Family (1), Hospitality & Venues (3), Bucharest photoshoots (7), Events &
 * Celebrations (8), Arts & Culture (9). Packages are DRAFTS built on the starting price set in the
 * admin: check the prices before relying on them.
 */
type T = { ro: string; en: string }
type L<V> = { ro: V; en: V }
const t = (ro: string, en: string): T => ({ ro, en })

export type ServiceCopy = {
  id: number
  slug: T
  title: T
  tagline: T
  excerpt: T
  intro: T
  highlights: Array<{ title: T; description: T }>
  process: Array<{ title: T; description: T }>
  packages: Array<{ name: T; price: number; hours: number; description: T; includes: L<string[]>; popular?: boolean }>
  faqs: Array<{ question: T; answer: T }>
  keywords: string[]
  seo: { title: T; description: T }
  /** Titled photo groups. `photos` replaces the loose gallery when given (services 1 and 3). */
  sections: Array<{ title: T; description: T; photos?: number[] }>
}

export const services: ServiceCopy[] = [
  {
    id: 1,
    slug: t('sedinta-foto-familie-portret', 'family-portrait-photography'),
    title: t('Ședințe foto de familie și portret', 'Family & Portrait Photography'),
    tagline: t('Ședințe foto de familie, cuplu și portret în București și Ilfov', 'Family, couple and portrait photoshoots in Bucharest and Ilfov'),
    excerpt: t(
      'Ședințe foto de familie, cuplu, copii și portret în București și Ilfov: fotografii naturale, în lumină frumoasă, fără poze rigide.',
      'Family, couple, kids and portrait photoshoots in Bucharest and Ilfov: natural photos in beautiful light, without stiff poses.',
    ),
    intro: t(
      'O ședință foto de familie bună nu arată ca o poză de grup la comandă. Arată ca voi: copiii care nu stau locului, râsul de după o glumă, felul în care vă țineți de mână. Lucrăm în stil documentar, cu puține indicații și multă răbdare, ca toată lumea să se relaxeze în primele zece minute.\n\nFacem ședințe foto de familie, de cuplu, cu copii, de maternitate și portrete individuale în parcuri, pe străzile vechi ale Bucureștiului, acasă la voi sau în natură, în Ilfov. Vă ajutăm să alegeți locul, ora potrivită pentru lumină și ținutele care arată bine împreună.\n\nVă trimitem un preview în 72 de ore și galeria completă, editată, într-o galerie online privată, gata de printat sau de pus pe perete.',
      "A good family photoshoot doesn't look like a group photo on command. It looks like you: kids who won't sit still, the laugh after a joke, the way you hold hands. We work in a documentary style, with few directions and lots of patience, so everyone relaxes in the first ten minutes.\n\nWe photograph families, couples, children, maternity sessions and individual portraits in parks, on Bucharest's old streets, at your home or out in nature in Ilfov. We help you choose the place, the right time of day for the light and outfits that work well together.\n\nYou get a sneak peek within 72 hours and the full edited set in a private online gallery, ready to print or hang on the wall.",
    ),
    highlights: [
      { title: t('Fără poze rigide', 'No stiff poses'), description: t('Vă dăm câteva repere, apoi vă lăsăm să fiți voi. Copiii se joacă, noi fotografiem.', 'We give you a few pointers, then let you be yourselves. The kids play, we photograph.') },
      { title: t('Lumină aleasă cu grijă', 'Light chosen with care'), description: t('Programăm ședința la ora de aur sau în lumina blândă a dimineții, pentru culori calde și piele frumoasă.', 'We plan the session for golden hour or soft morning light, for warm colours and flattering skin tones.') },
      { title: t('Locații în București și Ilfov', 'Locations in Bucharest and Ilfov'), description: t('Parcuri, străzi istorice, acasă la voi sau în natură. Vă propunem locuri potrivite vârstei copiilor și stilului vostru.', "Parks, historic streets, your home or out in nature. We suggest places that suit your children's ages and your style.") },
      { title: t('Ajutor cu ținutele', 'Help with outfits'), description: t('Vă trimitem un mic ghid de culori și haine, ca fotografiile să arate unitar.', 'We send you a short guide to colours and clothes so the photos look cohesive.') },
      { title: t('Preview în 72 de ore', 'Sneak peek in 72 hours'), description: t('Primiți primele fotografii editate în trei zile, iar restul într-o galerie online privată.', 'You get the first edited photos within three days and the rest in a private online gallery.') },
      { title: t('Print și album', 'Prints and albums'), description: t('Fotografiile sunt la rezoluție completă, gata de print. La cerere, pregătim și un album foto.', 'Photos come in full resolution, ready to print. We can also make a photo album on request.') },
    ],
    process: [
      { title: t('Ne scrieți', 'Get in touch'), description: t('Ne spuneți câți sunteți, vârsta copiilor și ce fel de fotografii vă doriți.', "Tell us how many of you there are, the children's ages and the kind of photos you want.") },
      { title: t('Alegem locul și ora', 'We pick the place and time'), description: t('Vă propunem locații și ora cu cea mai bună lumină, plus sfaturi pentru ținute.', 'We suggest locations and the time with the best light, plus outfit tips.') },
      { title: t('Ședința foto', 'The photoshoot'), description: t('O oră sau două relaxate, cu pauze pentru copii și fără grabă.', 'One or two relaxed hours, with breaks for the kids and no rush.') },
      { title: t('Galeria voastră', 'Your gallery'), description: t('Preview în 72 de ore, apoi galeria completă, editată, online.', 'Sneak peek within 72 hours, then the full edited gallery online.') },
    ],
    packages: [
      { name: t('Esențial', 'Essential'), price: 1200, hours: 1, description: t('O ședință foto de familie, cuplu sau portret, într-o singură locație.', 'One family, couple or portrait session in a single location.'), includes: { ro: ['1 fotograf', '1 oră de fotografiere', 'O locație în București sau Ilfov', '40+ fotografii editate', 'Galerie online privată'], en: ['1 photographer', '1 hour of shooting', 'One location in Bucharest or Ilfov', '40+ edited photos', 'Private online gallery'] } },
      { name: t('Poveste', 'Story'), price: 1500, hours: 2, popular: true, description: t('Mai mult timp, două locații și o schimbare de ținută.', 'More time, two locations and an outfit change.'), includes: { ro: ['1 fotograf', '2 ore de fotografiere', 'Două locații', '80+ fotografii editate', 'Preview în 72 de ore', 'Galerie online privată'], en: ['1 photographer', '2 hours of shooting', 'Two locations', '80+ edited photos', 'Sneak peek in 72 hours', 'Private online gallery'] } },
      { name: t('Foto + video', 'Photo + video'), price: 1900, hours: 3, description: t('Fotografii și un film scurt de familie, ca amintirile să aibă și sunet.', 'Photos plus a short family film, so your memories have sound too.'), includes: { ro: ['1 fotograf', '1 videograf', '3 ore', '120+ fotografii editate', 'Film de 1–2 minute', 'Galerie online privată'], en: ['1 photographer', '1 videographer', '3 hours', '120+ edited photos', '1–2 minute film', 'Private online gallery'] } },
    ],
    faqs: [
      { question: t('Ce ne îmbrăcăm la ședința foto de familie?', 'What should we wear for a family photoshoot?'), answer: t('Alegeți 2–3 culori care se potrivesc, fără logo-uri mari și fără modele foarte aglomerate. Vă trimitem un ghid scurt de ținute după rezervare.', 'Choose 2–3 colours that go together, avoiding big logos and very busy patterns. We send you a short outfit guide after booking.') },
      { question: t('Ce facem dacă cel mic nu are chef de poze?', "What if our little one isn't in the mood?"), answer: t('Este normal. Lăsăm copiii să se joace, luăm pauze și fotografiem momentele reale. De cele mai multe ori, acestea devin fotografiile preferate.', 'That is normal. We let the kids play, take breaks and photograph the real moments. Those often end up being your favourite photos.') },
      { question: t('Unde facem ședința foto în București?', 'Where in Bucharest do we do the photoshoot?'), answer: t('Parcurile Herăstrău și Cișmigiu, Grădina Botanică, străzile din Centrul Vechi, Cotroceni sau acasă la voi. Pentru un aer de natură mergem în Ilfov, la Snagov, Corbeanca sau Mogoșoaia.', "King Michael I (Herăstrău) Park, Cișmigiu, the Botanical Garden, the Old Town streets, Cotroceni or your home. For a nature feel we head to Ilfov: Snagov, Corbeanca or Mogoșoaia.") },
      { question: t('Cât durează până primim fotografiile?', 'How long until we get the photos?'), answer: t('Un preview în 72 de ore și galeria completă, editată, în aproximativ două săptămâni.', 'A sneak peek within 72 hours and the full edited gallery in about two weeks.') },
    ],
    keywords: ['ședință foto familie București', 'fotograf familie București', 'ședință foto cuplu București', 'fotograf copii București', 'ședință foto maternitate București', 'family photographer Bucharest', 'family photoshoot Bucharest'],
    seo: {
      title: t('Ședință foto de familie București | Lumenza', 'Family Photographer Bucharest | Lumenza'),
      description: t('Ședințe foto de familie, cuplu și copii în București și Ilfov. Fotografii naturale, fără poze rigide, preview în 72 de ore. Verifică data liberă.', 'Family, couple and kids photoshoots in Bucharest and Ilfov. Natural photos with no stiff poses and a sneak peek in 72 hours. Check your date.'),
    },
    sections: [
      { title: t('Ședință foto de familie în aer liber', 'Outdoor family photoshoot'), description: t('Joacă, îmbrățișări și lumina caldă a apusului: o ședință foto de familie relaxată, în natură.', 'Play, hugs and warm sunset light: a relaxed family photoshoot outdoors.'), photos: [158, 157, 156] },
      { title: t('Ședință foto de Crăciun în familie', 'Christmas family photoshoot'), description: t('Decor de sărbători, luminițe și pături calde: fotografii de familie pentru felicitarea de Crăciun.', 'Holiday props, fairy lights and warm blankets: family photos for your Christmas card.'), photos: [161, 160, 159] },
    ],
  },
  {
    id: 3,
    slug: t('fotografie-restaurante-hoteluri', 'restaurant-hotel-photography'),
    title: t('Fotografie pentru restaurante, hoteluri și locații', 'Restaurant, Hotel & Venue Photography'),
    tagline: t('Fotografie de interior și food photography pentru HoReCa în București', 'Interior and food photography for restaurants, cafés and hotels in Bucharest'),
    excerpt: t(
      'Fotografie pentru restaurante, cafenele, baruri, hoteluri și locații de evenimente din București: interioare, preparate, băuturi și echipă.',
      'Photography for restaurants, cafés, bars, hotels and event venues in Bucharest: interiors, dishes, drinks and team.',
    ),
    intro: t(
      'Oaspeții vă aleg din fotografii: pe Google Maps, pe Booking, în meniul de pe Glovo sau pe Instagram. Facem fotografii de interior, food photography și imagini cu atmosfera locului care arată exact ce primește un client când intră pe ușă.\n\nFotografiem restaurante, cafenele, baruri, hoteluri, pensiuni și locații de evenimente în București și Ilfov. Lucrăm înainte de deschidere sau în orele liniștite, ca să nu încurcăm serviciul, și ne coordonăm cu bucătarul pentru ordinea preparatelor.\n\nPrimiți imagini editate în formatele de care aveți nevoie: orizontale pentru site și Google, verticale pentru Instagram și TikTok, decupaje pentru meniu și platformele de livrare.',
      'Guests choose you from photos: on Google Maps, on Booking, in your Glovo menu or on Instagram. We create interior photography, food photography and atmosphere shots that show exactly what a guest gets when they walk through the door.\n\nWe photograph restaurants, cafés, bars, hotels, guesthouses and event venues in Bucharest and Ilfov. We work before opening or during quiet hours so service is not disturbed, and we agree the order of dishes with the chef.\n\nYou receive edited images in the formats you need: landscape for your website and Google, vertical for Instagram and TikTok, and clean crops for menus and delivery apps.',
    ),
    highlights: [
      { title: t('Interioare fără distorsiuni', 'Interiors without distortion'), description: t('Linii drepte, lumină naturală echilibrată și culori fidele, ca spațiul să arate ca în realitate.', 'Straight lines, balanced natural light and true colours, so the space looks as it does in real life.') },
      { title: t('Food photography care vinde', 'Food photography that sells'), description: t('Preparate și cocktailuri fotografiate cât sunt proaspete, cu stilizare simplă și apetisantă.', 'Dishes and cocktails shot while fresh, with simple, appetising styling.') },
      { title: t('Fără să opriți serviciul', 'No need to stop service'), description: t('Ne programăm înainte de deschidere sau în orele liniștite și lucrăm cu o echipă mică.', 'We schedule before opening or during quiet hours and work with a small crew.') },
      { title: t('Formate pentru fiecare platformă', 'Formats for every platform'), description: t('Imagini pentru site, Google Business Profile, Booking, platformele de livrare și social media.', 'Images for your website, Google Business Profile, Booking, delivery apps and social media.') },
    ],
    process: [
      { title: t('Brief scurt', 'Short brief'), description: t('Ne spuneți ce preparate, spații și momente vreți să arătați și unde vor fi folosite imaginile.', 'Tell us which dishes, spaces and moments to show and where the images will be used.') },
      { title: t('Lista de cadre', 'Shot list'), description: t('Facem împreună lista de cadre și programul, în funcție de bucătărie și de lumină.', 'We agree the shot list and schedule around the kitchen and the light.') },
      { title: t('Ziua fotografierii', 'Shoot day'), description: t('Fotografiem interiorul, preparatele, băuturile și, dacă vreți, echipa la lucru.', 'We shoot the interior, dishes, drinks and, if you like, the team at work.') },
      { title: t('Livrare', 'Delivery'), description: t('Selecție editată în 5–7 zile lucrătoare, în formatele cerute.', 'Edited selection in 5–7 working days, in the formats you need.') },
    ],
    packages: [
      { name: t('Social media', 'Social media'), price: 1500, hours: 3, description: t('Un set de imagini noi pentru Instagram, Google și platformele de livrare.', 'A fresh set of images for Instagram, Google and delivery apps.'), includes: { ro: ['1 fotograf', '3 ore', 'Până la 10 preparate sau băuturi', 'Cadre de interior și atmosferă', '30 de imagini editate', 'Formate orizontale și verticale'], en: ['1 photographer', '3 hours', 'Up to 10 dishes or drinks', 'Interior and atmosphere shots', '30 edited images', 'Landscape and vertical formats'] } },
      { name: t('Meniu complet', 'Full menu'), price: 2200, hours: 5, popular: true, description: t('Tot meniul, interiorul și detaliile care vă fac diferiți.', 'The whole menu, the interior and the details that set you apart.'), includes: { ro: ['1 fotograf', '5 ore', 'Până la 25 de preparate sau băuturi', 'Interior, exterior și detalii', '60 de imagini editate', 'Decupaje pentru meniu și livrare'], en: ['1 photographer', '5 hours', 'Up to 25 dishes or drinks', 'Interior, exterior and details', '60 edited images', 'Clean crops for menus and delivery'] } },
      { name: t('Foto + reel', 'Photo + reel'), price: 3000, hours: 8, description: t('O zi întreagă de conținut: fotografii și un video vertical pentru social media.', 'A full day of content: photos plus a vertical video for social media.'), includes: { ro: ['1 fotograf', '1 videograf', '8 ore', '80 de imagini editate', 'Reel vertical de 30–60 de secunde', 'Portrete ale echipei'], en: ['1 photographer', '1 videographer', '8 hours', '80 edited images', '30–60 second vertical reel', 'Team portraits'] } },
    ],
    faqs: [
      { question: t('Trebuie să închidem restaurantul pentru ședința foto?', 'Do we need to close the restaurant for the shoot?'), answer: t('Nu. Lucrăm de obicei dimineața, înainte de deschidere, sau în intervalul liniștit de după-amiază. Pentru cadrele cu oaspeți putem fotografia și în timpul serviciului, discret.', 'No. We usually work in the morning before opening or in the quiet afternoon window. For shots with guests we can also photograph discreetly during service.') },
      { question: t('Aduceți lumini și recuzită?', 'Do you bring lights and props?'), answer: t('Aducem lumini, fundaluri și câteva elemente simple de stilizare. Preparatele, veselă și decorul vostru rămân vedetele.', 'We bring lights, backdrops and a few simple styling items. Your dishes, tableware and décor stay the stars.') },
      { question: t('Putem folosi fotografiile pe Google, Booking și Glovo?', 'Can we use the photos on Google, Booking and Glovo?'), answer: t('Da. Primiți licență de folosire comercială pentru site, social media, platforme de rezervare și livrare și materiale tipărite.', 'Yes. You get a commercial licence for your website, social media, booking and delivery platforms and printed materials.') },
    ],
    keywords: ['fotografie restaurant București', 'fotograf restaurant București', 'food photography București', 'fotografie HoReCa', 'fotografie hotel București', 'fotografie interior restaurant', 'restaurant photographer Bucharest'],
    seo: {
      title: t('Fotografie restaurant și hotel București | Lumenza', 'Restaurant & Hotel Photographer Bucharest | Lumenza'),
      description: t('Fotografie pentru restaurante, cafenele, baruri și hoteluri în București: interioare, food photography și imagini pentru Google, Booking și social media.', 'Restaurant, café, bar and hotel photography in Bucharest: interiors, food photography and images for Google, Booking and social media.'),
    },
    sections: [
      { title: t('Fotografie de interior pentru restaurante', 'Restaurant interior photography'), description: t('Spațiul, lumina și atmosfera localului, fotografiate fără distorsiuni.', "The venue's space, light and atmosphere, photographed without distortion."), photos: [164, 163, 162] },
      { title: t('Food photography: preparate și băuturi', 'Food & drinks photography'), description: t('Preparate, cocktailuri și mese servite, fotografiate pentru meniu, site și Instagram.', 'Dishes, cocktails and served tables, photographed for your menu, website and Instagram.'), photos: [168, 167, 166, 165] },
    ],
  },
  {
    id: 7,
    slug: t('sedinta-foto-bucuresti', 'bucharest-photoshoot'),
    title: t('Ședință foto în București', 'Bucharest Photoshoot'),
    tagline: t('Ședințe foto în oraș pentru cupluri, familii, prieteni și turiști', 'City photoshoots in Bucharest for couples, families, friends and visitors'),
    excerpt: t(
      'Ședință foto în București pentru cupluri, familii, prieteni și turiști: Centrul Vechi, Ateneul, Calea Victoriei și parcurile orașului, ziua sau seara.',
      'A Bucharest photoshoot for couples, families, friends and visitors: the Old Town, the Athenaeum, Calea Victoriei and the city parks, by day or at night.',
    ),
    intro: t(
      'O ședință foto în București este o plimbare prin cele mai frumoase colțuri ale orașului, cu un fotograf care știe unde cade lumina și cum să vă facă să uitați de aparat. Pornim de la Ateneul Român, trecem pe Calea Victoriei și prin pasajele din Centrul Vechi sau ne oprim în Cișmigiu și Herăstrău.\n\nFotografiem cupluri, familii, grupuri de prieteni, aniversări, cereri în căsătorie surpriză și turiști care vor o amintire mai frumoasă decât un selfie. Ședința poate fi la răsărit, când orașul e gol, la ora de aur sau seara, printre luminile orașului.\n\nVă trimitem traseul și ora înainte, iar fotografiile editate ajung într-o galerie online privată.',
      "A Bucharest photoshoot is a walk through the city's most beautiful corners with a photographer who knows where the light falls and how to make you forget the camera. We start at the Romanian Athenaeum, walk Calea Victoriei and the Old Town passages, or stop in Cișmigiu and Herăstrău parks.\n\nWe photograph couples, families, groups of friends, anniversaries, surprise proposals and visitors who want a better souvenir than a selfie. The session can be at sunrise when the city is empty, at golden hour or in the evening among the city lights.\n\nWe send you the route and time in advance, and your edited photos arrive in a private online gallery.",
    ),
    highlights: [
      { title: t('Trasee prin locurile frumoase', 'Routes through the best spots'), description: t('Ateneul Român, Calea Victoriei, Pasajul Macca-Villacrosse, Centrul Vechi, Cișmigiu și Herăstrău.', 'The Romanian Athenaeum, Calea Victoriei, Macca-Villacrosse Passage, the Old Town, Cișmigiu and Herăstrău.') },
      { title: t('Ziua sau seara', 'Day or night'), description: t('Răsărit fără turiști, ora de aur sau o ședință foto de seară, printre lumini.', 'Sunrise without crowds, golden hour or an evening session among the lights.') },
      { title: t('În română sau engleză', 'In English or Romanian'), description: t('Ideal pentru turiști și expați: vă ghidăm prin oraș și pe parcursul ședinței.', 'Ideal for visitors and expats: we guide you through the city and the session.') },
      { title: t('Fotografii gata de împărtășit', 'Photos ready to share'), description: t('Preview în 48 de ore, ca să le puteți posta cât sunteți încă în vacanță.', 'A sneak peek within 48 hours, so you can post while you are still on holiday.') },
    ],
    process: [
      { title: t('Ne scrieți', 'Get in touch'), description: t('Ne spuneți data, câți sunteți și ce stil vă place.', 'Tell us the date, how many of you there are and the style you like.') },
      { title: t('Traseul', 'The route'), description: t('Vă propunem un traseu și ora potrivită pentru lumină și pentru mai puțină aglomerație.', 'We suggest a route and the right time for good light and fewer crowds.') },
      { title: t('Plimbarea foto', 'The photo walk'), description: t('Ne întâlnim la primul punct și ne plimbăm prin oraș, fără grabă.', 'We meet at the first spot and walk through the city at an easy pace.') },
      { title: t('Galeria', 'The gallery'), description: t('Preview în 48 de ore și galeria completă în aproximativ o săptămână.', 'Sneak peek within 48 hours and the full gallery in about a week.') },
    ],
    packages: [
      { name: t('Mini', 'Mini'), price: 300, hours: 1, description: t('O ședință scurtă într-o singură zonă a orașului.', 'A short session in one area of the city.'), includes: { ro: ['1 fotograf', '1 oră', 'O zonă din București', '30+ fotografii editate', 'Galerie online privată'], en: ['1 photographer', '1 hour', 'One area of Bucharest', '30+ edited photos', 'Private online gallery'] } },
      { name: t('Plimbare prin oraș', 'City walk'), price: 450, hours: 2, popular: true, description: t('Două-trei locuri emblematice și timp pentru momente spontane.', 'Two or three landmarks and time for spontaneous moments.'), includes: { ro: ['1 fotograf', '2 ore', '2–3 locații', '60+ fotografii editate', 'Preview în 48 de ore'], en: ['1 photographer', '2 hours', '2–3 locations', '60+ edited photos', 'Sneak peek in 48 hours'] } },
      { name: t('De la apus la noapte', 'Sunset to night'), price: 650, hours: 3, description: t('Ora de aur și luminile orașului, într-o singură seară.', 'Golden hour and the city lights in one evening.'), includes: { ro: ['1 fotograf', '3 ore', 'Locații la apus și seara', '90+ fotografii editate', 'Preview în 48 de ore'], en: ['1 photographer', '3 hours', 'Sunset and night locations', '90+ edited photos', 'Sneak peek in 48 hours'] } },
    ],
    faqs: [
      { question: t('Care sunt cele mai frumoase locuri pentru o ședință foto în București?', 'What are the best places for a photoshoot in Bucharest?'), answer: t('Ateneul Român, Calea Victoriei, Pasajul Macca-Villacrosse și Stavropoleos în Centrul Vechi, Cișmigiu, Parcul Regele Mihai I (Herăstrău) și vilele din Cotroceni. Alegem împreună în funcție de stilul vostru.', 'The Romanian Athenaeum, Calea Victoriei, Macca-Villacrosse Passage and Stavropoleos in the Old Town, Cișmigiu, King Michael I (Herăstrău) Park and the villas of Cotroceni. We choose together to suit your style.') },
      { question: t('Puteți fotografia o cerere în căsătorie surpriză?', 'Can you photograph a surprise proposal?'), answer: t('Da. Stabilim dinainte locul și semnalul, stăm discret deoparte și surprindem momentul și reacția, apoi facem câteva portrete împreună.', 'Yes. We agree the spot and the signal in advance, stay discreetly out of sight to capture the moment and the reaction, then take a few portraits together.') },
      { question: t('Suntem turiști și nu vorbim română. Este o problemă?', "We are visitors and don't speak Romanian. Is that a problem?"), answer: t('Deloc. Lucrăm în engleză și vă putem recomanda și locuri de văzut sau de mâncat după ședință.', 'Not at all. We work in English and can also recommend places to see or eat after the session.') },
      { question: t('Ce facem dacă plouă?', 'What if it rains?'), answer: t('Mutăm ședința într-o altă zi fără cost sau alegem locuri acoperite, precum pasajele din centru. Uneori, străzile ude dau cele mai frumoase reflexii.', 'We move the session to another day at no cost or choose covered spots such as the city-centre passages. Sometimes wet streets give the best reflections.') },
    ],
    keywords: ['ședință foto București', 'ședință foto cuplu București', 'fotograf București', 'ședință foto Centrul Vechi', 'ședință foto de seară București', 'Bucharest photoshoot', 'photographer in Bucharest', 'Bucharest couple photoshoot'],
    seo: {
      title: t('Ședință foto în București: cuplu, familie | Lumenza', 'Bucharest Photoshoot for Couples & Visitors | Lumenza'),
      description: t('Ședință foto în București pentru cupluri, familii, prieteni și turiști: Ateneul, Centrul Vechi, Calea Victoriei. Ziua sau seara, de la 300 €.', 'A Bucharest photoshoot for couples, families, friends and visitors: the Athenaeum, the Old Town, Calea Victoriei. Day or night, from €300.'),
    },
    sections: [
      { title: t('Ședință foto de cuplu în oraș', 'Couple photoshoot in the city'), description: t('Plimbare în doi pe străzi vechi, cu clădiri istorice, cafea și o bicicletă: portrete de cuplu naturale, în stil documentar.', 'A walk for two along old streets with historic buildings, coffee and a bicycle: natural couple portraits in a documentary style.') },
      { title: t('Ședință foto de cuplu la mare', 'Couple photoshoot by the sea'), description: t('Valuri, vânt și lumina apusului: o ședință foto de cuplu în vacanță, plină de mișcare.', 'Waves, wind and sunset light: a holiday couple photoshoot full of movement.') },
      { title: t('Ședință foto de Crăciun în familie', 'Christmas family photoshoot'), description: t('O seară de iarnă cu luminițe, cadouri și foc de tabără lângă o dubiță portocalie: fotografii de familie pentru sărbători.', 'A winter evening with fairy lights, gifts and a fire pit by an orange van: family photos for the holidays.') },
      { title: t('Ședință foto de familie în aer liber', 'Outdoor family photoshoot'), description: t('Joacă pe iarbă, îmbrățișări și lumină caldă: o ședință foto de familie relaxată, în natură.', 'Playing on the grass, hugs and warm light: a relaxed family photoshoot outdoors.') },
    ],
  },
  {
    id: 8,
    slug: t('fotograf-aniversari-petreceri', 'birthday-party-photographer'),
    title: t('Fotograf aniversări și petreceri', 'Birthday & Party Photographer'),
    tagline: t('Fotografii pentru aniversări, petreceri private și evenimente restrânse în București', 'Photos of birthdays, private parties and small events in Bucharest'),
    excerpt: t(
      'Fotograf pentru aniversări, zile de naștere pentru copii, petreceri private, absolviri și evenimente restrânse în București și Ilfov.',
      "Photographer for birthdays, kids' parties, private parties, graduations and small events in Bucharest and Ilfov.",
    ),
    intro: t(
      'De la tortul cu lumânări și fețele fericite până la dansul spontan de la final, surprindem atmosfera, oamenii și detaliile care fac petrecerea voastră specială. Lucrăm discret, ca invitații să se simtă bine, iar voi să vă bucurați de seară.\n\nFotografiem zile de naștere pentru adulți și copii, aniversări de cuplu, petreceri private, cine în familie, petreceri surpriză, logodne, absolviri și evenimente restrânse, acasă, în restaurante, în grădini sau în locații din București și Ilfov.\n\nPrimiți un preview în 48 de ore și galeria completă, editată, într-o galerie online pe care o puteți trimite tuturor invitaților.',
      'From birthday cakes and happy faces to spontaneous dancing at the end, we capture the atmosphere, the people and the details that make your celebration special. We work discreetly so your guests feel at ease and you can enjoy the evening.\n\nWe photograph adult and kids\' birthdays, anniversaries, private parties, family dinners, surprise parties, engagement parties, graduations and small events at home, in restaurants, in gardens or at venues across Bucharest and Ilfov.\n\nYou get a sneak peek within 48 hours and the full edited set in an online gallery you can share with all your guests.',
    ),
    highlights: [
      { title: t('Discreți, nu deranjăm', 'Discreet, never in the way'), description: t('Fotografiem din mers, fără să oprim petrecerea pentru poze.', 'We shoot as things happen, without stopping the party for photos.') },
      { title: t('Momentele care contează', 'The moments that matter'), description: t('Surpriza, tortul, toasturile, dansul și portretele de grup.', 'The surprise, the cake, the toasts, the dancing and the group photos.') },
      { title: t('Petreceri pentru copii', "Kids' parties"), description: t('Răbdare cu cei mici și fotografii naturale, fără zâmbete forțate.', 'Patience with little ones and natural photos without forced smiles.') },
      { title: t('Galerie pentru invitați', 'A gallery for your guests'), description: t('Un singur link pe care îl trimiteți tuturor, cu descărcare în rezoluție mare.', 'One link to send to everyone, with high-resolution downloads.') },
    ],
    process: [
      { title: t('Ne spuneți planul', 'Tell us the plan'), description: t('Data, locul, numărul de invitați și momentele importante ale serii.', 'The date, venue, number of guests and the key moments of the evening.') },
      { title: t('Stabilim programul', 'We set the schedule'), description: t('Ne aliniem cu organizatorul sau cu locația, ca să fim acolo la momentele cheie.', 'We coordinate with the organiser or venue so we are there for the key moments.') },
      { title: t('Petrecerea', 'The party'), description: t('Fotografiem discret, plus câteva portrete de grup rapide.', 'We photograph discreetly, plus a few quick group photos.') },
      { title: t('Galeria', 'The gallery'), description: t('Preview în 48 de ore, galeria completă în 1–2 săptămâni.', 'Sneak peek within 48 hours, the full gallery in 1–2 weeks.') },
    ],
    packages: [
      { name: t('Petrecere scurtă', 'Short party'), price: 800, hours: 3, description: t('Pentru o aniversare sau o petrecere de copii de câteva ore.', "For a birthday or a kids' party lasting a few hours."), includes: { ro: ['1 fotograf', '3 ore', '150+ fotografii editate', 'Portrete de grup', 'Galerie online pentru invitați'], en: ['1 photographer', '3 hours', '150+ edited photos', 'Group photos', 'Online gallery for guests'] } },
      { name: t('Seara completă', 'The whole evening'), price: 1100, hours: 5, popular: true, description: t('De la sosirea invitaților până la tort și dans.', 'From guest arrivals to the cake and the dancing.'), includes: { ro: ['1 fotograf', '5 ore', '300+ fotografii editate', 'Detalii și decor', 'Preview în 48 de ore', 'Galerie online pentru invitați'], en: ['1 photographer', '5 hours', '300+ edited photos', 'Details and décor', 'Sneak peek in 48 hours', 'Online gallery for guests'] } },
      { name: t('Foto + video', 'Photo + video'), price: 1600, hours: 5, description: t('Fotografii și un film scurt al serii.', 'Photos plus a short film of the evening.'), includes: { ro: ['1 fotograf', '1 videograf', '5 ore', '300+ fotografii editate', 'Film highlight de 2–3 minute'], en: ['1 photographer', '1 videographer', '5 hours', '300+ edited photos', '2–3 minute highlight film'] } },
    ],
    faqs: [
      { question: t('Fotografiați și petreceri pentru copii?', "Do you photograph kids' parties?"), answer: t('Da, des. Avem răbdare cu cei mici, nu folosim bliț puternic în fața lor și fotografiem jocul, nu doar pozele la tort.', "Yes, often. We are patient with little ones, avoid harsh flash in their faces and photograph the play, not just the cake photos.") },
      { question: t('Puteți ajunge pe ascuns pentru o petrecere surpriză?', 'Can you arrive secretly for a surprise party?'), answer: t('Sigur. Ne coordonăm cu organizatorul, ajungem înaintea sărbătoritului și suntem pregătiți pentru momentul surprizei.', 'Of course. We coordinate with the organiser, arrive before the guest of honour and are ready for the surprise moment.') },
      { question: t('Câte fotografii primim?', 'How many photos do we get?'), answer: t('În medie 50–60 de fotografii editate pe oră, în funcție de ritmul petrecerii.', 'On average 50–60 edited photos per hour, depending on the pace of the party.') },
    ],
    keywords: ['fotograf aniversare București', 'fotograf zi de naștere București', 'fotograf petrecere copii București', 'fotograf petrecere privată', 'fotograf absolvire București', 'birthday photographer Bucharest', 'party photographer Bucharest'],
    seo: {
      title: t('Fotograf aniversare și petrecere București | Lumenza', 'Birthday & Party Photographer Bucharest | Lumenza'),
      description: t('Fotograf pentru zile de naștere, petreceri pentru copii, petreceri private și absolviri în București și Ilfov. Discret, preview în 48 de ore.', "Photographer for birthdays, kids' parties, private parties and graduations in Bucharest and Ilfov. Discreet, with a sneak peek in 48 hours."),
    },
    sections: [
      { title: t('Fotograf pentru petreceri de copii', "Kids' birthday party photography"), description: t('Baloane, coifuri, tort și bucurie sinceră: fotografii naturale de la ziua de naștere a celui mic.', "Balloons, party hats, cake and real joy: natural photos from your little one's birthday.") },
      { title: t('Fotograf zi de naștere', 'Birthday photography'), description: t('Surpriza, lumânările și toți oamenii dragi: o aniversare fotografiată spontan, fără poze regizate.', 'The surprise, the candles and all your favourite people: a birthday photographed as it happens, with no staged poses.') },
      { title: t('Fotografie la petreceri private', 'Private party photography'), description: t('Prieteni, toasturi și lumina apusului: fotografii de petrecere în stil documentar.', 'Friends, toasts and sunset light: documentary-style party photography.') },
      { title: t('Evenimente restrânse', 'Small event photography'), description: t('Întâlniri intime în aer liber, fotografiate discret, cu atenție la atmosferă și la detalii.', 'Intimate outdoor gatherings, photographed discreetly with care for the atmosphere and the details.') },
      { title: t('Ședință foto de absolvire', 'Graduation photoshoot'), description: t('Robe, toci și zâmbete: portrete de absolvire în oraș, singuri sau cu prietenii.', 'Gowns, caps and smiles: graduation portraits in the city, on your own or with friends.') },
    ],
  },
  {
    id: 9,
    slug: t('fotograf-expozitii-evenimente-culturale', 'arts-culture-event-photography'),
    title: t('Fotograf expoziții și evenimente culturale', 'Arts, Culture & Exhibition Photography'),
    tagline: t('Vernisaje, expoziții, ateliere și evenimente culturale în București', 'Exhibition openings, workshops and cultural events in Bucharest'),
    excerpt: t(
      'Fotografie pentru vernisaje, expoziții, galerii, ateliere de artă, workshopuri, spectacole și evenimente culturale în București.',
      'Photography for exhibition openings, galleries, artist studios, workshops, performances and cultural events in Bucharest.',
    ),
    intro: t(
      'Un vernisaj durează o seară, dar fotografiile rămân în arhivă, în dosarele de finanțare și în presă. Documentăm expoziții, lucrări, artiști și public, cu atenție la lumina spațiului și la culorile fidele ale lucrărilor.\n\nLucrăm cu galerii, muzee, artiști, ONG-uri culturale și organizatori de workshopuri și festivaluri din București: vernisaje, expoziții foto și de artă, instalații, ateliere de pictură, lansări de carte, spectacole și evenimente de comunitate.\n\nPrimiți o selecție rapidă pentru presă și social media în 24 de ore și galeria completă, cu imagini ale spațiului, ale lucrărilor și ale oamenilor.',
      "An opening lasts one evening, but the photos stay in the archive, in funding reports and in the press. We document exhibitions, artworks, artists and audiences, paying attention to the light in the space and to the true colours of the work.\n\nWe work with galleries, museums, artists, cultural NGOs and workshop and festival organisers in Bucharest: openings, photo and art exhibitions, installations, painting workshops, book launches, performances and community events.\n\nYou get a quick selection for press and social media within 24 hours and the full gallery with images of the space, the work and the people.",
    ),
    highlights: [
      { title: t('Culori fidele', 'True colours'), description: t('Lucrările arată ca în realitate, fără dominante de culoare de la lumina sălii.', 'Artworks look as they do in real life, without colour casts from the room lighting.') },
      { title: t('Spațiu, lucrări și oameni', 'Space, work and people'), description: t('Cadre largi ale expoziției, detalii ale lucrărilor, artiști și reacțiile publicului.', 'Wide views of the show, details of the work, the artists and the audience.') },
      { title: t('Selecție pentru presă în 24 de ore', 'Press selects in 24 hours'), description: t('Imagini gata de trimis presei și de postat cât evenimentul e încă de actualitate.', 'Images ready for the press and social media while the event is still news.') },
      { title: t('Pentru arhivă și finanțări', 'For archives and grant reports'), description: t('Galerie completă, denumită clar, potrivită pentru rapoarte și dosare de proiect.', 'A complete, clearly named gallery suitable for reports and project files.') },
    ],
    process: [
      { title: t('Programul evenimentului', 'The event schedule'), description: t('Ne trimiteți programul, lista de invitați importanți și lucrările cheie.', 'Send us the schedule, key guests and the key works.') },
      { title: t('Documentarea expoziției', 'Documenting the show'), description: t('Fotografiem spațiul și lucrările înainte de deschidere, cât sala e goală.', 'We photograph the space and the work before opening, while the room is empty.') },
      { title: t('Evenimentul', 'The event'), description: t('Discursuri, artiști, public și atmosferă, fotografiate discret.', 'Speeches, artists, audience and atmosphere, photographed discreetly.') },
      { title: t('Livrare', 'Delivery'), description: t('Selecție pentru presă în 24 de ore și galeria completă în 5–7 zile.', 'Press selects within 24 hours and the full gallery in 5–7 days.') },
    ],
    packages: [
      { name: t('Vernisaj', 'Opening night'), price: 900, hours: 3, description: t('Documentarea unui vernisaj sau a unui eveniment cultural de o seară.', 'Coverage of an opening or a one-evening cultural event.'), includes: { ro: ['1 fotograf', '3 ore', 'Fotografii ale spațiului înainte de deschidere', '100+ fotografii editate', 'Selecție pentru presă în 24 de ore'], en: ['1 photographer', '3 hours', 'Photos of the space before opening', '100+ edited photos', 'Press selects within 24 hours'] } },
      { name: t('Eveniment cultural', 'Cultural event'), price: 1300, hours: 5, popular: true, description: t('Workshopuri, festivaluri sau evenimente mai lungi, cu mai multe momente.', 'Workshops, festivals or longer events with several moments.'), includes: { ro: ['1 fotograf', '5 ore', '200+ fotografii editate', 'Documentarea lucrărilor', 'Selecție pentru presă în 24 de ore'], en: ['1 photographer', '5 hours', '200+ edited photos', 'Artwork documentation', 'Press selects within 24 hours'] } },
      { name: t('Foto + video', 'Photo + video'), price: 1900, hours: 5, description: t('Fotografii și un video recap pentru promovare și finanțatori.', 'Photos plus a recap video for promotion and funders.'), includes: { ro: ['1 fotograf', '1 videograf', '5 ore', '200+ fotografii editate', 'Video recap de 1–2 minute'], en: ['1 photographer', '1 videographer', '5 hours', '200+ edited photos', '1–2 minute recap video'] } },
    ],
    faqs: [
      { question: t('Fotografiați și lucrările separat, pentru catalog?', 'Do you also photograph the artworks for a catalogue?'), answer: t('Da. Putem fotografia lucrările una câte una, frontal și cu culori calibrate, înainte sau după vernisaj.', 'Yes. We can photograph the works one by one, straight on and colour-calibrated, before or after the opening.') },
      { question: t('Fotografiați spectacole fără bliț?', 'Do you photograph performances without flash?'), answer: t('Da. La spectacole și lecturi lucrăm fără bliț și cu declanșare silențioasă, ca să nu deranjăm artiștii și publicul.', 'Yes. At performances and readings we work without flash and with a silent shutter so artists and audience are not disturbed.') },
      { question: t('Pot folosi imaginile în presă și în rapoartele de finanțare?', 'Can we use the images in the press and in grant reports?'), answer: t('Da. Licența include presă, social media, site, rapoarte și materiale tipărite. Cerem doar menționarea autorului acolo unde este posibil.', 'Yes. The licence covers press, social media, your website, reports and print. We only ask for a photo credit where possible.') },
    ],
    keywords: ['fotograf vernisaj București', 'fotograf expoziție București', 'fotografie evenimente culturale', 'fotograf eveniment artă', 'fotograf workshop București', 'exhibition photographer Bucharest', 'art event photographer Bucharest'],
    seo: {
      title: t('Fotograf vernisaj și expoziție București | Lumenza', 'Exhibition & Art Event Photographer Bucharest | Lumenza'),
      description: t('Fotograf pentru vernisaje, expoziții, ateliere de artă și evenimente culturale în București. Culori fidele și selecție pentru presă în 24 de ore.', 'Photographer for exhibition openings, art workshops and cultural events in Bucharest. True colours and press selects within 24 hours.'),
    },
    sections: [
      { title: t('Fotografie de vernisaj și expoziție', 'Exhibition & opening photography'), description: t('Sala, panourile și lucrările, documentate clar, pentru arhivă, presă și social media.', 'The room, the panels and the works, documented clearly for the archive, press and social media.') },
      { title: t('Fotografie în atelierul artistului', "Artist studio photography"), description: t('Portrete de artist și procesul creativ, fotografiate în spațiul în care se nasc lucrările.', 'Artist portraits and the creative process, photographed in the space where the work is made.') },
      { title: t('Fotografie de workshop creativ', 'Creative workshop photography'), description: t('Mâini, pensule și culori: detaliile unui atelier de pictură, fotografiate de aproape.', 'Hands, brushes and colours: the details of a painting workshop, photographed up close.') },
    ],
  },
]

