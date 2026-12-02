/**
 * Area pages without the wedding focus: new intros, FAQs and SEO, plus fixes to the few venue
 * descriptions that talked about weddings. Venue names and the rest stay as they are.
 */
type T = { ro: string; en: string }
const t = (ro: string, en: string): T => ({ ro, en })

export type LocationCopy = {
  id: number
  intro: T
  /** Venue description overrides, by position in the list. */
  venues?: Record<number, T>
  /** Replaces the FAQ list (same length keeps the existing rows). */
  faqs?: Array<{ question: T; answer: T }>
  seo: { title: T; description: T }
}

export const locations: LocationCopy[] = [
  {
    id: 1,
    intro: t(
      'Bucureștiul este acasă. Știm ce străduțe din Centrul Vechi sunt goale la 8 dimineața, unde e liniște în Herăstrău sâmbăta și cât durează de fapt drumul dintre două locații la ora de vârf.\n\nCapitala are decoruri pentru orice ședință foto: palatele Belle Époque de pe Calea Victoriei, coloanele Ateneului Român, vilele din Cotroceni și Dorobanți și sticla modernă din Floreasca și Pipera. Primăvara, magnoliile și teii luminează parcurile; toamna, Cișmigiul se îmbracă în auriu.\n\nCa fotograf în București facem ședințe foto de familie și de cuplu, ședințe foto în oraș pentru turiști, fotografii la aniversări și petreceri, evenimente corporate și culturale, fotografie pentru restaurante și hoteluri și filmări de brand, fără taxă de deplasare în niciun sector.',
      "Bucharest is home. We know which Old Town lanes are empty at 8am, where Herăstrău is quiet on a Saturday and how long it really takes to get between two locations at rush hour.\n\nThe capital has a backdrop for every kind of photoshoot: the Belle Époque palaces on Calea Victoriei, the columns of the Romanian Athenaeum, the villas of Cotroceni and Dorobanți and the modern glass of Floreasca and Pipera. In spring, magnolias and linden trees light up the parks; in autumn, Cișmigiu turns gold.\n\nAs a photographer in Bucharest we do family and couple photoshoots, city photoshoots for visitors, birthday and party photography, corporate and cultural events, restaurant and hotel photography and brand films, with no travel fee in any sector.",
    ),
    venues: { 0: t('Lacul, rozariul și grădina japoneză: alegerea clasică pentru ședințe foto de familie și de cuplu în nordul orașului.', 'The lake, the rose garden and the Japanese garden: the classic choice for family and couple photoshoots in the north of the city.') },
    faqs: [
      { question: t('Există taxă de deplasare în București?', 'Is there a travel fee in Bucharest?'), answer: t('Nu. Toate sectoarele Bucureștiului sunt incluse, la fel și întregul județ Ilfov.', 'No. Every sector of Bucharest is included, and so is all of Ilfov County.') },
      { question: t('Unde facem o ședință foto în centrul Bucureștiului?', 'Where can we do a photoshoot in central Bucharest?'), answer: t('Pentru un aer clasic: Ateneul Român, Calea Victoriei și Pasajul Macca-Villacrosse. Pentru verdeață: Cișmigiu sau Herăstrău. Alegem ora după lumină și aglomerație, de obicei dimineața devreme sau la apus.', 'For a classic look: the Romanian Athenaeum, Calea Victoriei and Macca-Villacrosse Passage. For greenery: Cișmigiu or Herăstrău. We pick the time for light and crowds, usually early morning or sunset.') },
    ],
    seo: {
      title: t('Fotograf București: ședințe foto și evenimente | Lumenza', 'Photographer in Bucharest: Photoshoots & Events | Lumenza'),
      description: t('Fotograf în București pentru ședințe foto de familie și cuplu, aniversări, evenimente, restaurante și branduri. Fără taxă de deplasare în niciun sector.', 'Photographer in Bucharest for family and couple photoshoots, birthdays, events, restaurants and brands. No travel fee in any sector.'),
    },
  },
  {
    id: 2,
    intro: t(
      'Snagovul este refugiul de pe malul lacului al bucureștenilor: 40 de minute spre nord pe DN1 și sunteți printre păduri, pontoane și terase chiar pe apă.\n\nLacul lung și îngust oferă reflexii superbe seara, iar pădurea de pe mal dă o lumină verde și blândă. Este un loc excelent pentru ședințe foto de familie și de cuplu în natură, pentru aniversări și petreceri private în locațiile de pe malul lacului, dar și pentru filmări de brand și fotografii pentru pensiuni și restaurante. Din iunie până în august, apusul văzut de pe malul vestic este spectaculos; în septembrie, diminețile aduc ceață deasupra apei.\n\nCunoaștem pontoanele, drumurile care se aglomerează vinerea după-amiaza și locurile care arată cel mai bine din dronă. Nu se aplică taxă de deplasare.',
      "Snagov is Bucharest's lakeside escape: 40 minutes north on the DN1 and you are among forests, jetties and terraces right on the water.\n\nThe long, narrow lake gives beautiful reflections in the evening, and the forest on its banks gives soft green light. It is a great place for family and couple photoshoots in nature, for birthdays and private parties at lakeside venues, and for brand films and photos of guesthouses and restaurants. From June to August the sunset from the west bank is spectacular; in September, mornings bring mist over the water.\n\nWe know the jetties, the roads that jam on Friday afternoons and the spots that look best from a drone. No travel fee applies.",
    ),
    faqs: [
      { question: t('Puteți filma cu drona la Snagov?', 'Can you fly a drone at Snagov?'), answer: t('În cea mai mare parte a zonei, da, cu avizele necesare. Le solicităm din timp și verificăm regulile locației.', 'In most of the area, yes, with the required permits. We apply in advance and check the venue rules.') },
      { question: t('Care este cel mai bun moment pentru o ședință foto la Snagov?', 'When is the best time for a photoshoot at Snagov?'), answer: t('Ultima oră dinaintea apusului, din iunie până în august, sau dimineața devreme în septembrie, când e ceață pe lac.', 'The last hour before sunset from June to August, or early morning in September when there is mist on the lake.') },
    ],
    seo: {
      title: t('Fotograf Snagov: ședințe foto și petreceri la lac | Lumenza', 'Snagov Photographer: Lakeside Photoshoots | Lumenza'),
      description: t('Ședințe foto de familie și cuplu, petreceri private și fotografie pentru pensiuni și restaurante la Snagov. Apusuri pe lac, fără taxă de deplasare.', 'Family and couple photoshoots, private parties and guesthouse and restaurant photography at Snagov. Lake sunsets, no travel fee.'),
    },
  },
  {
    id: 3,
    intro: t(
      'Ilfovul înconjoară Bucureștiul ca un inel verde. La 20–40 de minute de oraș găsiți palate, mănăstiri pe malul lacurilor, păduri, câmpuri deschise și locații de evenimente cu grădini mari, care nu ar încăpea niciodată în oraș.\n\nAici facem ședințe foto de familie în natură, fotografii la aniversări și petreceri private în vile cu grădină, evenimente corporate în hotelurile de lângă oraș și fotografie pentru restaurante, pensiuni și locații de evenimente. Construim programul în funcție de A3, DN1 și centură, ca nimeni să nu aștepte în trafic.\n\nȘi lumina e altfel aici: câmpurile și lacurile oferă vara apusuri lungi și blânde, perfecte pentru portretele de la ora de aur. Deplasarea oriunde în județ este inclusă.',
      'Ilfov wraps around Bucharest like a green ring. Within 20–40 minutes of the city you find palaces, lakeside monasteries, forests, open fields and event venues with big gardens that would never fit in town.\n\nHere we do family photoshoots in nature, birthday and private party photography in villas with gardens, corporate events in the hotels just outside the city, and photography for restaurants, guesthouses and event venues. We plan around the A3, the DN1 and the ring road so nobody waits in traffic.\n\nThe light is different here too: the fields and lakes give long, soft summer sunsets, perfect for golden-hour portraits. Travel anywhere in the county is included.',
    ),
    venues: {
      0: t('Palat din secolul al XIX-lea, cu parc pe malul lacului Buftea: un decor romantic pentru portrete și evenimente.', 'A 19th-century palace with a park on the shore of Lake Buftea: a romantic setting for portraits and events.'),
      2: t('Mănăstire istorică pe malul lacului, lângă Gruiu: un loc liniștit, cu apă și pădure, departe de oraș.', 'A historic lakeside monastery near Gruiu: a quiet place with water and forest, far from the city.'),
    },
    seo: {
      title: t('Fotograf în Ilfov: ședințe foto și evenimente | Lumenza', 'Photographer in Ilfov: Photoshoots & Events | Lumenza'),
      description: t('Fotograf în județul Ilfov: ședințe foto de familie în natură, aniversări, petreceri private, evenimente corporate și HoReCa. Deplasare inclusă.', 'Photographer in Ilfov County: family photoshoots in nature, birthdays, private parties, corporate events and hospitality. Travel included.'),
    },
  },
  {
    id: 4,
    intro: t(
      'Corbeanca este partea liniștită și verde a nordului Ilfovului, la aproximativ 30 de minute de București, între pădure și câmpuri. Multe familii locuiesc aici sau aleg vilele cu grădină pentru aniversări, petreceri private și evenimente relaxate în aer liber.\n\nCe ne place cel mai mult este spațiul: câmpuri care strălucesc la apus, ulițe cu copaci în Tamași și Ostratu și marginea Pădurii Corbeanca, la doar câteva minute. Este locul ideal pentru ședințe foto de familie, cu copii sau de cuplu, naturale și nepozate.\n\nÎn weekend, drumul prin Otopeni și Balotești se încarcă repede, așa că planificăm atent deplasarea. Ca peste tot în Ilfov, nu se aplică taxă de deplasare.',
      "Corbeanca is the quiet, green side of northern Ilfov, about 30 minutes from Bucharest between forest and fields. Many families live here or choose villas with gardens for birthdays, private parties and relaxed outdoor events.\n\nWhat we love most is the space: fields that glow at sunset, tree-lined lanes in Tamași and Ostratu and the edge of Corbeanca Forest just minutes away. It is the ideal place for natural, unposed family, kids and couple photoshoots.\n\nAt weekends the road through Otopeni and Balotești fills up fast, so we plan the journey carefully. As everywhere in Ilfov, no travel fee applies.",
    ),
    venues: {
      1: t('Grădini și vile private pentru aniversări, petreceri private și evenimente în aer liber.', 'Gardens and private villas for birthdays, private parties and outdoor events.'),
      2: t('Drumuri de țară, câmpuri și apusuri pentru ședințe foto de familie și de cuplu relaxate.', 'Country lanes, fields and sunsets for relaxed family and couple photoshoots.'),
    },
    faqs: [
      { question: t('Fotografiați petreceri în grădină în Corbeanca?', 'Do you photograph garden parties in Corbeanca?'), answer: t('Da. Aniversările și petrecerile private în grădină, cu 20–80 de invitați, sunt printre preferatele noastre.', 'Yes. Birthdays and private garden parties with 20–80 guests are among our favourites.') },
      { question: t('Putem face o ședință foto de familie în Corbeanca?', 'Can we do a family photoshoot in Corbeanca?'), answer: t('Sigur. Câmpurile și marginea pădurii arată minunat în ultima oră dinaintea apusului și le putem combina cu o oprire la lacul Snagov.', 'Of course. The fields and the forest edge look wonderful in the last hour before sunset, and we can combine them with a stop at Lake Snagov.') },
    ],
    seo: {
      title: t('Fotograf Corbeanca: ședințe foto și petreceri | Lumenza', 'Corbeanca Photographer: Family Photoshoots | Lumenza'),
      description: t('Ședințe foto de familie și cuplu în natură, aniversări și petreceri în grădină în Corbeanca, la 30 de minute de București. Fără taxă de deplasare.', 'Family and couple photoshoots in nature, birthdays and garden parties in Corbeanca, 30 minutes from Bucharest. No travel fee.'),
    },
  },
  {
    id: 5,
    intro: t(
      'La Mogoșoaia se află una dintre cele mai fotografiate clădiri din jurul Bucureștiului: palatul brâncovenesc ridicat în 1702, cu loggia, piatra sculptată și grădinile care coboară spre lac. La doar 15–20 de minute de nord-vestul orașului, este un favorit pentru ședințe foto de cuplu și de familie, portrete și ședințe de absolvire.\n\nPalatul arată complet diferit de la un anotimp la altul: glicină și verde crud în mai, piatră caldă și umbre lungi vara, copaci aurii oglindiți în lac în octombrie. Grădinile pot fi aglomerate în după-amiezile de weekend, așa că alegem momentele mai liniștite și știm colțurile în care puteți avea locul doar pentru voi.\n\nFotografierea în incinta complexului poate presupune o taxă de acces, de care ne ocupăm din timp. Nu se aplică taxă de deplasare.',
      "Mogoșoaia is home to one of the most photographed buildings around Bucharest: the Brâncovenesc palace built in 1702, with its loggia, carved stone and gardens sloping down to the lake. Just 15–20 minutes north-west of the city, it is a favourite for couple and family photoshoots, portraits and graduation sessions.\n\nThe palace looks completely different from season to season: wisteria and fresh green in May, warm stone and long shadows in summer, golden trees reflected in the lake in October. The gardens can be busy on weekend afternoons, so we choose quieter times and know the corners where you can have the place to yourselves.\n\nShooting inside the complex may involve an access fee, which we arrange in advance. No travel fee applies.",
    ),
    faqs: [
      { question: t('Avem nevoie de autorizație pentru fotografii la Palatul Mogoșoaia?', 'Do we need a permit to take photos at Mogoșoaia Palace?'), answer: t('Pentru ședințele foto profesionale, complexul percepe de obicei o taxă de acces. Verificăm regulile în vigoare și ne ocupăm de ea înainte de data voastră.', 'For professional photoshoots the complex usually charges an access fee. We check the current rules and arrange it before your date.') },
      { question: t('Când este Mogoșoaia cel mai puțin aglomerată?', 'When is Mogoșoaia least crowded?'), answer: t('Dimineața, în zilele lucrătoare, și în ultima oră înainte de închidere. Sâmbăta planificăm o ședință scurtă și eficientă, în afara orelor de vârf.', 'Weekday mornings and the last hour before closing. On Saturdays we plan a short, efficient session outside peak hours.') },
    ],
    seo: {
      title: t('Ședință foto la Palatul Mogoșoaia | Lumenza', 'Photoshoot at Mogoșoaia Palace | Lumenza'),
      description: t('Ședință foto de cuplu, familie sau absolvire la Palatul Mogoșoaia, la 20 de minute de București. Știm orele liniștite și ne ocupăm de taxa de acces.', 'Couple, family or graduation photoshoot at Mogoșoaia Palace, 20 minutes from Bucharest. We know the quiet hours and arrange the access fee.'),
    },
  },
  {
    id: 6,
    intro: t(
      'Voluntari și Pipera se află chiar la marginea de nord-est a Bucureștiului și sunt locul unde se desfășoară o mare parte din viața de business a orașului. În clădirile de birouri din Pipera lucrează firme de tehnologie, bănci și multinaționale, de aceea aici filmăm cele mai multe video-uri de prezentare a firmei, campanii de recrutare și zile de portrete pentru echipe.\n\nFațadele de sticlă și piațetele deschise dau un aspect curat și modern, perfect pentru conținutul de brand, mai ales în lumina blândă a dimineții. Pentru familiile care locuiesc în noile cartiere rezidențiale de aici facem ședințe foto acasă sau în Pădurea Băneasa, la câteva minute.\n\nTraficul pe arterele principale din Pipera este intens la orele de vârf, așa că programăm filmările la birou între 10:00 și 16:00. Nu se aplică taxă de deplasare.',
      "Voluntari and Pipera sit right on Bucharest's north-eastern edge and are where much of the city's business life happens. Pipera's office buildings house tech companies, banks and multinationals, which is why we film most of our company presentation videos, recruitment campaigns and team headshot days here.\n\nGlass façades and open plazas give a clean, modern look that is perfect for brand content, especially in soft morning light. For families living in the new residential neighbourhoods we do photoshoots at home or in Băneasa Forest, a few minutes away.\n\nTraffic on Pipera's main roads is heavy at rush hour, so we schedule office shoots between 10:00 and 16:00. No travel fee applies.",
    ),
    seo: {
      title: t('Fotograf Pipera și Voluntari: corporate și familie | Lumenza', 'Pipera & Voluntari Photographer: Corporate | Lumenza'),
      description: t('Video de prezentare firmă, portrete de echipă și evenimente corporate în Pipera și Voluntari, plus ședințe foto de familie. Fără taxă de deplasare.', 'Company videos, team headshots and corporate events in Pipera and Voluntari, plus family photoshoots. No travel fee.'),
    },
  },
  {
    id: 7,
    intro: t(
      'Otopeni este cunoscut mai ales pentru Aeroportul Internațional Henri Coandă, dar pentru noi este poarta spre nordul Ilfovului. Hotelurile și centrele de conferințe din jurul aeroportului găzduiesc evenimente corporate, lansări de produs, petreceri de firmă și aniversări mari, pe care le fotografiem și le filmăm des.\n\nPentru familiile și cuplurile care vin în vizită din străinătate, Otopeni este un punct de plecare practic pentru o ședință foto în București sau în pădurile din nordul Ilfovului. Therme București, din Balotești, este la zece minute, pentru ședințe de brand neobișnuite și colorate.\n\nLângă aeroport nu se poate zbura cu drona, așa că aici ne concentrăm pe cadre cinematice de la sol. Deplasarea este mereu inclusă.',
      "Otopeni is best known for Henri Coandă International Airport, but for us it is the gateway to northern Ilfov. The hotels and conference centres around the airport host corporate events, product launches, company parties and big birthday celebrations, which we photograph and film often.\n\nFor families and couples visiting from abroad, Otopeni is a practical starting point for a photoshoot in Bucharest or in the forests of northern Ilfov. Therme București in Balotești is ten minutes away for unusual, colourful brand shoots.\n\nDrones can't fly near the airport, so here we focus on cinematic shots from the ground. Travel is always included.",
    ),
    venues: {
      0: t('Momentele sosirii pentru familiile și oaspeții care vin din străinătate.', 'Arrival moments for families and guests flying in from abroad.'),
      1: t('Saloane și săli pentru evenimente corporate, conferințe și petreceri mari.', 'Ballrooms and halls for corporate events, conferences and large parties.'),
    },
    faqs: [
      { question: t('Organizăm un eveniment corporate lângă aeroport. Puteți veni?', 'We are holding a corporate event near the airport. Can you cover it?'), answer: t('Da. Fotografiem des conferințe și petreceri de firmă în hotelurile din Otopeni, iar deplasarea este inclusă.', 'Yes. We often photograph conferences and company parties in Otopeni hotels, and travel is included.') },
      { question: t('Puteți folosi drona în Otopeni?', 'Can you use a drone in Otopeni?'), answer: t('Nu. Zona din jurul aeroportului este spațiu aerian restricționat. Planificăm în schimb cadre cinematice de la sol sau adăugăm filmări aeriene într-o a doua locație, mai departe de aeroport.', 'No. The area around the airport is restricted airspace. Instead we plan cinematic ground shots or add aerial footage at a second location further from the airport.') },
    ],
    seo: {
      title: t('Fotograf Otopeni: evenimente corporate și petreceri | Lumenza', 'Otopeni Photographer: Corporate Events | Lumenza'),
      description: t('Fotograf și videograf pentru evenimente corporate, conferințe și petreceri în hotelurile din Otopeni, lângă aeroport. Deplasare inclusă.', 'Photographer and videographer for corporate events, conferences and parties in Otopeni hotels near the airport. Travel included.'),
    },
  },
]
