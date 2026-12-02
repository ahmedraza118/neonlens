/**
 * SEO review, Dec 2026: the pages the first content refresh did not rewrite.
 *  - Services 2 (company video), 4 (corporate events), 5 (product), 6 (christening): richer intro,
 *    4 highlights, 4 process steps, 4–5 FAQs (FAQ rich results, long-tail searches), Romanian-first
 *    keywords. Titles, URLs, packages, prices and photos are NOT touched.
 *  - Posts 4 and 5 had ~20 words of body text (thin content): full articles + FAQs.
 *  - Meta fixes: titles over 60 / descriptions outside 120–160 characters.
 *  - Team bio: wedding wording removed (the site no longer offers weddings).
 * Every fact used (prices, delivery times, what is included) is already in the CMS.
 *
 *   DATABASE_URL=file:./neonlens-live-copy.db DRY=1 npm run content:seo-review   → local dry run
 *   DATABASE_URL=file:./neonlens-live-copy.db npm run content:seo-review         → local copy
 *   npm run content:seo-review                                                   → live (backs up first)
 */
import config from '@payload-config'
import fs from 'fs/promises'
import path from 'path'
import { getPayload } from 'payload'

type T = { ro: string; en: string }
const t = (ro: string, en: string): T => ({ ro, en })
type Item = { title: T; description: T }
type Faq = { question: T; answer: T }

type ServiceCopy = {
  id: number
  tagline: T
  excerpt: T
  intro: T
  highlights: Item[]
  process: Item[]
  faqs: Faq[]
  keywords: string[]
  seo: { title: T; description: T }
}

const item = (roT: string, enT: string, roD: string, enD: string): Item => ({ title: t(roT, enT), description: t(roD, enD) })
const faq = (roQ: string, enQ: string, roA: string, enA: string): Faq => ({ question: t(roQ, enQ), answer: t(roA, enA) })

const services: ServiceCopy[] = [
  {
    id: 2,
    tagline: t('Video de prezentare firmă, reclame și conținut social în București', 'Company presentation videos, ads and social content in Bucharest'),
    excerpt: t(
      'Video de prezentare firmă în București: de la brief și scenariu la filmare și montaj, cu variante 16:9, 9:16 și 1:1 pentru site, LinkedIn, Instagram și TikTok.',
      'Company presentation videos in Bucharest: from brief and script to filming and edit, with 16:9, 9:16 and 1:1 versions for your website, LinkedIn, Instagram and TikTok.',
    ),
    intro: t(
      'Un video de prezentare a firmei bun răspunde în primele cinci secunde la întrebarea clientului: „de ce voi?”. Pornim de la un brief clar, apoi ne ocupăm de tot restul: scenariu, locații, casting, filmare, montaj, color, sunet și subtitrări.\n\nFilmăm video-uri de prezentare, reclame pentru social media, lansări de produs, video-uri de recrutare și testimoniale de clienți pentru firme din București și Ilfov, la birou, în fabrică, în showroom sau în oraș. Fiecare proiect pleacă cu filmul principal 16:9 și cu variantele verticale 9:16 și pătrate 1:1 de care echipa de social media chiar are nevoie.\n\nPrimul montaj vine în 7 zile lucrătoare, cu două runde de modificări incluse. Facturăm ca firmă din București, pe comandă sau pe contract-cadru.',
      'A good company presentation video answers the client’s question in the first five seconds: “why you?”. We start from a clear brief, then handle the rest: script, locations, casting, filming, editing, colour, sound and subtitles.\n\nWe film company presentation videos, social media ads, product launches, recruitment videos and client testimonials for businesses in Bucharest and Ilfov: in your office, factory or showroom, or out in the city. Every project ships with the main 16:9 film plus the 9:16 vertical and 1:1 square versions your social media team actually needs.\n\nThe first cut arrives within 7 working days, with two rounds of changes included. We invoice as a Bucharest-registered company, per order or under a framework contract.',
    ),
    highlights: [
      item('Concept și scenariu', 'Concept and script', 'Transformăm o idee vagă într-un mesaj clar și un plan cadru cu cadru.', 'We turn a vague idea into a clear message and a shot-by-shot plan.'),
      item('Toate formatele', 'Every format', 'Film principal 16:9, plus variante 9:16 și 1:1 pentru fiecare platformă, cu subtitrări.', 'A main 16:9 film plus 9:16 and 1:1 versions for every platform, with subtitles.'),
      item('Foto + video în aceeași zi', 'Photo + video on the same day', 'Fotografii asortate, realizate pe același platou, la birou sau în oraș.', 'Matching photos shot on the same set, in your office or around the city.'),
      item('Primul montaj în 7 zile', 'First cut in 7 days', 'Primul montaj în 7 zile lucrătoare și două runde de modificări incluse.', 'The first cut within 7 working days and two rounds of changes included.'),
    ],
    process: [
      item('Brief', 'Brief', 'Obiective, public, canale și termen limită, la o întâlnire la sediul vostru sau online.', 'Goals, audience, channels and deadline, in a meeting at your office or online.'),
      item('Pre-producție', 'Pre-production', 'Scenariu, storyboard, locații în București, autorizații de filmare și actori.', 'Script, storyboard, Bucharest locations, filming permits and actors.'),
      item('Filmare', 'Filming', 'Echipă suplă, camere de cinema, lumini și sunet profesionist.', 'A lean crew with cinema cameras, lighting and professional sound.'),
      item('Post-producție', 'Post-production', 'Montaj, color, sound design, subtitrări și două runde de modificări.', 'Editing, colour, sound design, subtitles and two rounds of changes.'),
    ],
    faqs: [
      faq(
        'Cât costă un video de prezentare a firmei în București?',
        'How much does a company presentation video cost in Bucharest?',
        'Pachetul social pornește de la 900 € (o jumătate de zi de filmare, 5 video-uri verticale). Un film de prezentare de 60–90 de secunde, cu scenariu și o zi întreagă de filmare, costă 2.500 €, iar o campanie de mai multe zile pornește de la 5.500 €. Prețul final depinde de numărul de locații, de actori și de variantele de care aveți nevoie.',
        'The social package starts at €900 (half a day of filming, 5 vertical videos). A 60–90 second presentation film with a script and a full day of filming costs €2,500, and a multi-day campaign starts at €5,500. The final price depends on the number of locations, actors and versions you need.',
      ),
      faq(
        'Cât durează realizarea unui video de prezentare?',
        'How long does a company video take?',
        'De la brief la filmare trec de obicei 1–2 săptămâni, pentru scenariu, locații și autorizații. Primul montaj vine în 7 zile lucrătoare după filmare, iar după cele două runde de modificări filmul final e gata, de regulă, în 2–3 săptămâni de la filmare.',
        'From brief to filming usually takes 1–2 weeks for the script, locations and permits. The first cut arrives within 7 working days of filming, and after the two rounds of changes the final film is usually ready 2–3 weeks after the shoot.',
      ),
      faq(
        'Primim și variante pentru social media?',
        'Do we also get versions for social media?',
        'Da. Pe lângă filmul principal 16:9 pentru site și YouTube, livrăm variante verticale 9:16 pentru Reels, TikTok și Stories și pătrate 1:1 pentru feed și LinkedIn, toate cu subtitrări, pentru că majoritatea oamenilor le privesc fără sunet.',
        'Yes. Alongside the main 16:9 film for your website and YouTube, we deliver 9:16 vertical versions for Reels, TikTok and Stories and 1:1 squares for feeds and LinkedIn, all subtitled, because most people watch without sound.',
      ),
      faq(
        'Emiteți facturi pentru companii?',
        'Do you invoice companies?',
        'Da, facturăm ca firmă înregistrată în România, cu sediul în București, și putem lucra pe bază de comandă fermă sau contract-cadru.',
        'Yes, we invoice as a Romanian-registered company based in Bucharest and can work per purchase order or under a framework contract.',
      ),
      faq(
        'Filmați și în engleză, pentru clienți internaționali?',
        'Can you film in English for international clients?',
        'Da. Lucrăm în română și în engleză, putem scrie scenariul și intervieva vorbitori în ambele limbi și livrăm subtitrări în română și engleză.',
        'Yes. We work in Romanian and English, can write the script and interview speakers in either language, and deliver Romanian and English subtitles.',
      ),
    ],
    keywords: [
      'video prezentare firmă București',
      'producție video București',
      'filmare video firmă',
      'video corporate București',
      'reclame video social media',
      'video recrutare firmă',
      'company video Bucharest',
      'video production Bucharest',
    ],
    seo: {
      title: t('Video prezentare firmă București | Lumenza', 'Company Video Production Bucharest | Lumenza'),
      description: t(
        'Video de prezentare firmă în București: scenariu, filmare și montaj, cu variante pentru social media. Primul montaj în 7 zile. De la 900 €.',
        'Company presentation videos in Bucharest: script, filming and edit, plus versions for social media. First cut in 7 working days. From €900.',
      ),
    },
  },
  {
    id: 4,
    tagline: t('Fotograf conferințe, lansări, team building și portrete de echipă în București', 'Conference, launch, team-building and team headshot photographer in Bucharest'),
    excerpt: t(
      'Fotograf evenimente corporate în București și Ilfov: conferințe, lansări, gale, team building și portrete de echipă, cu selecție editată livrată în aceeași zi.',
      'Corporate event photographer in Bucharest and Ilfov: conferences, launches, galas, team building and team headshots, with edited selects delivered the same day.',
    ),
    intro: t(
      'Evenimentele corporate se mișcă repede, iar noi la fel. Fotografiem conferințe la Romexpo și în marile hoteluri din București, lansări de produs, gale, team building-uri și petreceri de firmă, discret și documentar: speakerii, energia publicului, networking-ul, brandingul și detaliile.\n\nAveți nevoie de conținut cât timp evenimentul încă are loc? Livrăm 20–40 de fotografii editate în aceeași zi, ca echipa de comunicare să poată posta pe LinkedIn și Instagram în timp real. Galeria completă vine în 3 zile lucrătoare, cu licență comercială pentru marketing, PR și presă.\n\nAmenajăm și un studio de portrete la birou, din Pipera și Floreasca până în centru, ca toată echipa să primească portrete profesionale unitare pentru site și LinkedIn într-o singură zi.',
      'Corporate events move fast, and so do we. We photograph conferences at Romexpo and in Bucharest’s major hotels, product launches, galas, team-building days and company parties in a discreet, documentary style: speakers, audience energy, networking, branding and details.\n\nNeed content while the event is still running? We deliver 20–40 edited photos on the same day, so your comms team can post on LinkedIn and Instagram in real time. The full gallery follows within 3 working days, with a commercial licence for marketing, PR and press.\n\nWe also set up a headshot studio in your office, from Pipera and Floreasca to the city centre, so the whole team gets consistent professional portraits for the website and LinkedIn in a single day.',
    ),
    highlights: [
      item('Selecție în aceeași zi', 'Same-day selects', '20–40 de fotografii editate, livrate în timpul evenimentului sau imediat după.', '20–40 edited photos, delivered during the event or right after it.'),
      item('Studio de portrete la birou', 'Office headshot studio', 'Portrete unitare pentru până la 60 de persoane, cu lumină de studio, la sediul vostru.', 'Consistent headshots for up to 60 people, with studio lighting, at your office.'),
      item('Galerie în 3 zile', 'Gallery in 3 days', 'Galeria completă, editată, în 3 zile lucrătoare, gata de trimis presei.', 'The full edited gallery within 3 working days, ready to send to the press.'),
      item('Licență comercială', 'Commercial licence', 'Folosiți fotografiile în marketing, PR, rapoarte anuale și reclame.', 'Use the photos in marketing, PR, annual reports and ads.'),
    ],
    process: [
      item('Programul evenimentului', 'Event schedule', 'Agenda, persoanele cheie, sponsorii și cadrele obligatorii.', 'The agenda, key people, sponsors and must-have shots.'),
      item('Recunoaștere', 'Venue check', 'Verificăm sala, lumina și accesul la scenă înainte de start.', 'We check the room, the light and stage access before the start.'),
      item('Fotografiere', 'Coverage', 'Discret, rapid și conform programului, fără să deranjăm speakerii.', 'Discreet, fast and on schedule, without disturbing the speakers.'),
      item('Livrare', 'Delivery', 'Selecție în aceeași zi, galeria completă în 3 zile lucrătoare.', 'Same-day selects, the full gallery within 3 working days.'),
    ],
    faqs: [
      faq(
        'Cât costă un fotograf pentru un eveniment corporate în București?',
        'How much does a corporate event photographer cost in Bucharest?',
        'O jumătate de zi (4 ore, 150+ fotografii editate) costă 450 €, iar o zi întreagă (8 ore, 300+ fotografii, selecție în aceeași zi și licență comercială) costă 800 €. O zi de portrete de echipă la birou, pentru până la 60 de persoane, costă 950 €.',
        'Half a day (4 hours, 150+ edited photos) costs €450, and a full day (8 hours, 300+ photos, same-day selects and a commercial licence) costs €800. A team headshot day at your office, for up to 60 people, costs €950.',
      ),
      faq(
        'Cât de repede primim fotografiile de la eveniment?',
        'How quickly do we get the event photos?',
        'Primiți 20–40 de fotografii editate în aceeași zi, pentru social media și comunicate, iar galeria completă în 3 zile lucrătoare.',
        'You get 20–40 edited photos on the same day for social media and press releases, and the full gallery within 3 working days.',
      ),
      faq(
        'Puteți face portrete profesionale pentru toată echipa?',
        'Can you take professional headshots for the whole team?',
        'Da. Aducem un studio mobil la birou, cu fundal și lumină unitare, ca portretele să arate la fel pe site și pe LinkedIn. Fotografiem până la 60 de persoane într-o zi, iar portretele retușate vin în 48 de ore.',
        'Yes. We bring a mobile studio to your office with a consistent backdrop and lighting, so headshots look the same on your website and LinkedIn. We photograph up to 60 people in a day, and retouched headshots arrive within 48 hours.',
      ),
      faq(
        'Lucrați și la evenimente în Ilfov, în Pipera sau Otopeni?',
        'Do you cover events in Ilfov, Pipera or Otopeni?',
        'Da, fotografiem evenimente în tot Bucureștiul și județul Ilfov, inclusiv Pipera, Voluntari și hotelurile de conferințe din Otopeni, fără taxă de deplasare.',
        'Yes, we cover events across Bucharest and Ilfov County, including Pipera, Voluntari and the conference hotels in Otopeni, with no travel fee.',
      ),
      faq(
        'Emiteți factură pe firmă?',
        'Do you invoice companies?',
        'Da, facturăm ca firmă înregistrată în România, cu sediul în București, pe comandă sau pe contract-cadru pentru evenimente recurente.',
        'Yes, we invoice as a Romanian-registered company based in Bucharest, per order or under a framework contract for recurring events.',
      ),
    ],
    keywords: [
      'fotograf evenimente corporate București',
      'fotograf conferință București',
      'fotograf eveniment firmă',
      'portrete profesionale angajați',
      'fotograf team building',
      'fotograf lansare produs',
      'corporate event photographer Bucharest',
      'corporate headshots Bucharest',
    ],
    seo: {
      title: t('Fotograf evenimente corporate București | Lumenza', 'Corporate Event Photographer Bucharest | Lumenza'),
      description: t(
        'Fotograf pentru conferințe, lansări și team building în București și Ilfov, cu poze editate în aceeași zi și portrete de echipă la birou. De la 450 €.',
        'Photographer for conferences, launches and team building in Bucharest and Ilfov, with same-day edited photos and office team headshots. From €450.',
      ),
    },
  },
  {
    id: 5,
    tagline: t('Fotografii de produs pentru magazine online, eMAG și reclame, realizate în București', 'Product photos for online shops, marketplaces and ads, shot in Bucharest'),
    excerpt: t(
      'Fotografie de produs în București: packshot-uri pe fundal alb pentru magazinul online și eMAG, plus imagini lifestyle pentru Instagram și reclame. De la 300 €.',
      'Product photography in Bucharest: white-background packshots for your online shop and marketplaces, plus lifestyle images for Instagram and ads. From €300.',
    ),
    intro: t(
      'Fotografiile de produs sunt vitrina magazinului vostru online: clientul nu poate atinge produsul, așa că se bazează pe ce vede. În studioul nostru din București realizăm packshot-uri unitare, cu culori fidele, pe fundal alb pentru magazinul online, eMAG și Amazon, și imagini lifestyle stilizate care arată produsul în context.\n\nAduceți produsele la studio, în Sectorul 1, sau trimiteți-le prin curier. Fotografiem tethered, adică pe ecran mare, ca să puteți aproba imaginile pe loc, apoi retușăm praful, reflexiile și culorile.\n\nPrimiți fișierele în toate dimensiunile de care au nevoie magazinul, marketplace-urile și platformele de reclame, denumite după codul produsului, gata de urcat.',
      'Product photos are your online shop’s window: customers can’t touch the product, so they rely on what they see. In our Bucharest studio we shoot consistent, colour-accurate packshots on white for your online shop, eMAG and Amazon, and styled lifestyle images that show the product in context.\n\nBring your products to the studio in Sector 1 or send them by courier. We shoot tethered, straight to a large screen, so you can approve images on the spot, then retouch dust, reflections and colour.\n\nYou get files in every size your shop, marketplaces and ad platforms need, named by product code and ready to upload.',
    ),
    highlights: [
      item('Gata pentru marketplace', 'Marketplace-ready', 'Fundal alb pur, conform cerințelor eMAG și Amazon.', 'Pure white backgrounds that meet eMAG and Amazon requirements.'),
      item('Culori fidele', 'True colours', 'Flux de lucru calibrat, ca produsele să arate exact ca în realitate și să aveți mai puține retururi.', 'A calibrated workflow, so products look exactly as they do in real life and you get fewer returns.'),
      item('Decoruri lifestyle', 'Lifestyle sets', 'Scene stilizate, recuzită și modele, la cerere, în studio sau în locații din București.', 'Styled scenes, props and models on request, in the studio or on location in Bucharest.'),
      item('Aprobare pe loc', 'Approve on the spot', 'Fotografiem tethered, pe ecran mare, ca să vedeți fiecare cadru înainte să trecem mai departe.', 'We shoot tethered to a large screen, so you see every frame before we move on.'),
    ],
    process: [
      item('Lista de cadre', 'Shot list', 'Unghiuri, încadrări și formate stabilite de la început.', 'Angles, framing and formats agreed up front.'),
      item('Produsele ajung la studio', 'Products arrive', 'Le aduceți în Sectorul 1 sau le trimiteți prin curier; le verificăm și le pregătim.', 'Bring them to Sector 1 or send them by courier; we check and prep them.'),
      item('Ziua în studio', 'Studio day', 'Fotografiere tethered în studioul nostru din București, cu aprobare pe loc.', 'A tethered shoot in our Bucharest studio, with on-the-spot approval.'),
      item('Retuș și livrare', 'Retouch and delivery', 'Corectăm praful, reflexiile și culorile și livrăm fișierele denumite după cod.', 'We fix dust, reflections and colour and deliver files named by product code.'),
    ],
    faqs: [
      faq(
        'Cât costă fotografia de produs în București?',
        'How much does product photography cost in Bucharest?',
        'Pachetul Starter costă 300 € pentru până la 10 produse, cu 3 unghiuri fiecare, pe fundal alb. Pachetul Catalog costă 750 € pentru până la 40 de produse, plus 10 fotografii lifestyle, iar o campanie cu decoruri stilizate și model pornește de la 1.600 €.',
        'The Starter package costs €300 for up to 10 products, 3 angles each, on white. The Catalogue package costs €750 for up to 40 products plus 10 lifestyle photos, and a campaign with styled sets and a model starts at €1,600.',
      ),
      faq(
        'Fotografiile respectă cerințele eMAG și Amazon?',
        'Do the photos meet eMAG and Amazon requirements?',
        'Da. Imaginea principală este pe fundal alb pur, cu produsul centrat și încadrat cum cer marketplace-urile, iar fișierele sunt livrate la rezoluția cerută de fiecare platformă.',
        'Yes. The main image is on a pure white background, with the product centred and framed the way marketplaces require, and files are delivered at the resolution each platform asks for.',
      ),
      faq(
        'Trebuie să vin la studio sau pot trimite produsele prin curier?',
        'Do I need to come to the studio, or can I send products by courier?',
        'Cum vă e mai simplu. Puteți veni la studio, în Sectorul 1, ca să aprobați cadrele pe loc, sau puteți trimite produsele prin curier și urmări ședința online. Vi le returnăm după fotografiere.',
        'Whichever is easier. You can come to the studio in Sector 1 to approve shots on the spot, or send the products by courier and follow the shoot online. We return them after the shoot.',
      ),
      faq(
        'Faceți și fotografii lifestyle pentru Instagram și reclame?',
        'Do you also shoot lifestyle photos for Instagram and ads?',
        'Da. Pe lângă packshot-uri, creăm scene stilizate cu recuzită și, la cerere, modele, în studio sau în locații din București, încadrate pentru Instagram, Facebook și reclame.',
        'Yes. Besides packshots, we create styled scenes with props and, on request, models, in the studio or on location in Bucharest, framed for Instagram, Facebook and ads.',
      ),
    ],
    keywords: [
      'fotografie produs București',
      'fotograf produse magazin online',
      'fotografii produse eMAG',
      'packshot fundal alb',
      'fotografie e-commerce',
      'studio foto produse București',
      'product photography Bucharest',
      'e-commerce photography Bucharest',
    ],
    seo: {
      title: t('Fotografie produs București pentru magazin online | Lumenza', 'Product Photography Bucharest for Online Shops | Lumenza'),
      description: t(
        'Fotografie de produs în București: packshot-uri pe fundal alb pentru magazinul online și eMAG, plus imagini lifestyle. Până la 10 produse de la 300 €.',
        'Product photography in Bucharest: white-background packshots for your online shop and marketplaces, plus lifestyle images. Up to 10 products from €300.',
      ),
    },
  },
  {
    id: 6,
    tagline: t('Fotograf și videograf de botez în București și Ilfov, de la biserică la petrecere', 'Christening photographer and videographer in Bucharest and Ilfov, from church to party'),
    excerpt: t(
      'Fotograf de botez în București și Ilfov, discret și atent: slujba ortodoxă, nașii, familia și petrecerea de după, în fotografii și film. De la 450 €.',
      'Christening photographer in Bucharest and Ilfov, discreet and attentive: the Orthodox service, godparents, family and the party afterwards, in photos and film. From €450.',
    ),
    intro: t(
      'Botezul e scurt, emoționant și nu se mai repetă. În douăzeci de minute, preotul, nașii, bebelușul și o biserică plină de rude își joacă fiecare rolul, iar cei mai mulți părinți își amintesc foarte puțin după aceea. Treaba noastră este să puteți retrăi fiecare clipă.\n\nFotografiem și filmăm botezuri în biserici și mănăstiri din București și Ilfov, discret și fără bliț în timpul slujbei, respectând indicațiile preotului despre unde putem sta. Apoi vă însoțim la restaurant pentru portrete de familie relaxate, urările nașilor, tortul și petrecerea.\n\nFamiliile mixte și nașii veniți din străinătate sunt bineveniți: lucrăm în română și engleză și le putem explica invitaților care văd pentru prima dată un botez ortodox ce se întâmplă la fiecare pas.',
      'A christening is short, emotional and never happens twice. In twenty minutes the priest, the godparents, the baby and a church full of relatives each play their part, and most parents remember very little afterwards. Our job is to let you relive every moment.\n\nWe photograph and film christenings in churches and monasteries across Bucharest and Ilfov, discreetly and without flash during the service, following the priest’s guidance on where we can stand. Then we join you at the restaurant for relaxed family portraits, the godparents’ wishes, the cake and the party.\n\nMixed families and godparents from abroad are welcome: we work in Romanian and English and can explain each step of an Orthodox christening to guests seeing one for the first time.',
    ),
    highlights: [
      item('Fără bliț în biserică', 'No flash in church', 'Obiective luminoase și declanșare silențioasă, ca slujba să rămână liniștită, iar preotul să se simtă confortabil.', 'Fast lenses and a silent shutter, so the service stays calm and the priest feels comfortable.'),
      item('Fiecare moment al ritualului', 'Every moment of the ritual', 'Lepădările, cufundarea în cristelniță, ungerea cu Sfântul Mir, prima împărtășanie și tunderea.', 'The renunciations, the immersion in the font, the anointing with chrism, first communion and the hair cutting.'),
      item('Portrete de familie', 'Family portraits', 'Părinți, nași și bunici, fotografiați pe îndelete înainte sau după slujbă.', 'Parents, godparents and grandparents, photographed unhurriedly before or after the service.'),
      item('Foto și film', 'Photo and film', 'Fotografii și un film highlight de 3–4 minute, de la biserică la tortul de la petrecere.', 'Photos and a 3–4 minute highlight film, from the church to the cake at the party.'),
    ],
    process: [
      item('Un apel scurt', 'A short call', 'Notăm biserica, restaurantul, invitații și momentele la care țineți.', 'We note the church, the restaurant, the guests and the moments that matter to you.'),
      item('Coordonare cu parohia', 'Coordinating with the parish', 'Confirmăm din timp cu biserica regulile pentru fotografiere și ora slujbei.', 'We confirm the church’s photography rules and the service time in advance.'),
      item('Ziua botezului', 'Christening day', 'Fotografiem discret slujba, apoi portretele și petrecerea.', 'We photograph the service discreetly, then the portraits and the party.'),
      item('Galerie și film', 'Gallery and film', 'Preview în 72 de ore, galeria completă în 2–3 săptămâni, filmul în 4–6 săptămâni.', 'A sneak peek within 72 hours, the full gallery in 2–3 weeks, the film in 4–6 weeks.'),
    ],
    faqs: [
      faq(
        'Cât costă un fotograf de botez în București?',
        'How much does a christening photographer cost in Bucharest?',
        'Pachetul Foto costă 450 € (3 ore, slujba și portretele de familie, 200+ fotografii editate). Foto + video costă 850 € (5 ore, slujba și petrecerea, plus un film de 3–4 minute), iar ziua completă, de la pregătirile de acasă la tort, costă 1.300 €.',
        'The Photo package costs €450 (3 hours, the service and family portraits, 200+ edited photos). Photo + video costs €850 (5 hours, the service and the party, plus a 3–4 minute film), and the full day, from getting ready at home to the cake, costs €1,300.',
      ),
      faq(
        'Cum se împarte timpul între biserică și restaurant?',
        'How is the time split between the church and the restaurant?',
        'Ajungem la biserică cu 20–30 de minute înainte, pentru detalii și fotografii cu familia, fotografiem slujba, apoi plecăm înainte spre restaurant ca să surprindem decorul înainte să sosească invitații. În București și Ilfov planificăm traseul ținând cont de traficul de duminică, de obicei lejer.',
        'We arrive at the church 20–30 minutes early for details and family photos, cover the service, then head to the restaurant ahead of you to capture the decor before the guests arrive. In Bucharest and Ilfov we plan the route around Sunday traffic, which is usually light.',
      ),
      faq(
        'Ce momente ale botezului ortodox surprindeți?',
        'Which moments of the Orthodox christening do you capture?',
        'Pe toate: lepădările de la intrarea în biserică, sfințirea apei, cufundarea de trei ori în cristelniță, ungerea cu mir, îmbrăcarea în haina albă și lumânarea, tunderea, prima împărtășanie și momentul în care nașii primesc copilul. Dacă sărbătoriți în aceeași zi și împlinirea unui an, fotografiem și tăierea moțului.',
        'All of them: the renunciations at the church entrance, the blessing of the water, the triple immersion in the font, the anointing with chrism, the white garment and candle, the hair cutting, first communion and the moment the godparents receive the child. If you also celebrate a first birthday that day, we photograph the moț (first haircut) ceremony too.',
      ),
      faq(
        'Când primim fotografiile și filmul de la botez?',
        'When do we get the christening photos and film?',
        'Primiți un preview în 72 de ore, galeria online completă în 2–3 săptămâni și filmul editat în 4–6 săptămâni.',
        'You get a sneak peek within 72 hours, the full online gallery in 2–3 weeks and the edited film in 4–6 weeks.',
      ),
      faq(
        'Cu cât timp înainte trebuie să rezervăm fotograful de botez?',
        'How far ahead should we book a christening photographer?',
        'Pentru duminicile din mai–septembrie vă recomandăm să ne scrieți cu 3–6 săptămâni înainte, imediat ce ați stabilit data cu parohia. În restul anului găsim de obicei o dată liberă și cu 1–2 săptămâni înainte.',
        'For Sundays from May to September we recommend writing 3–6 weeks ahead, as soon as you have fixed the date with the parish. The rest of the year we can usually find a free date 1–2 weeks ahead.',
      ),
    ],
    keywords: [
      'fotograf botez București',
      'fotograf și videograf botez',
      'filmare botez București',
      'fotograf botez Ilfov',
      'pachete foto video botez',
      'christening photographer Bucharest',
      'baptism photography Bucharest',
    ],
    seo: {
      title: t('Fotograf botez București și Ilfov | Lumenza', 'Christening Photographer Bucharest & Ilfov | Lumenza'),
      description: t(
        'Fotograf și videograf de botez în București și Ilfov: slujba fără bliț, nașii, familia și petrecerea, în fotografii și film. Pachete de la 450 €.',
        'Christening photographer and videographer in Bucharest and Ilfov: the service without flash, godparents, family and the party in photos and film. From €450.',
      ),
    },
  },
]

// ---------- Posts 4 and 5: full articles (they had headings and ~20 words) ----------
type Block = { h2: T } | { p: T }
const h2 = (ro: string, en: string): Block => ({ h2: { ro, en } })
const p = (ro: string, en: string): Block => ({ p: { ro, en } })
type PostCopy = { id: number; title: T; excerpt: T; body: Block[]; faqs: Faq[]; seo: { title: T; description: T } }

const posts: PostCopy[] = [
  {
    id: 4,
    title: t(
      'Brief pentru video de prezentare firmă: model pe o pagină (București)',
      'How to brief a company video in Bucharest (with a one-page template)',
    ),
    excerpt: t(
      'Cum scrieți brief-ul pentru un video de prezentare a firmei: un model pe o singură pagină, ce întrebări vă punem, cât costă și cum economisiți timp și buget.',
      'How to write a company video brief: a one-page template, the questions we will ask, what it costs and how to save time and budget.',
    ),
    body: [
      p(
        'Cele mai multe video-uri de prezentare care nu funcționează au aceeași problemă: au început fără un brief clar. Echipa de producție ghicește mesajul, filmarea durează mai mult, iar montajul trece prin cinci runde de modificări. Vestea bună este că un brief bun încape pe o singură pagină și se scrie într-o oră.',
        'Most company videos that don’t work share the same problem: they started without a clear brief. The production team guesses the message, the shoot runs long and the edit goes through five rounds of changes. The good news: a good brief fits on one page and takes an hour to write.',
      ),
      h2('Brief-ul pe o pagină', 'The one-page brief'),
      p(
        'Răspundeți pe scurt la șase întrebări. Ce vreți să facă oamenii după ce văd video-ul (să vă sune, să aplice la un job, să cumpere)? Cine este publicul (clienți, parteneri, candidați)? Care este mesajul principal, într-o singură propoziție? Unde va rula video-ul (site, LinkedIn, Instagram, TikTok, ecrane la evenimente)? Care este termenul limită? Și care este bugetul aproximativ?',
        'Answer six questions briefly. What do you want people to do after watching (call you, apply for a job, buy)? Who is the audience (clients, partners, candidates)? What is the main message, in one sentence? Where will the video run (website, LinkedIn, Instagram, TikTok, event screens)? What is the deadline? And what is the rough budget?',
      ),
      p(
        'Adăugați trei exemple de video-uri care vă plac, chiar și de la alte industrii, și unul care nu vă place. Ne spun mai mult despre ton, ritm și stil decât orice descriere.',
        'Add three example videos you like, even from other industries, and one you don’t. They tell us more about tone, pace and style than any description.',
      ),
      h2('Ce întrebări vă vom pune', 'The questions we will ask'),
      p(
        'La prima întâlnire, la sediul vostru sau online, clarificăm cine apare în video (fondatori, angajați, clienți, actori), dacă aveți nevoie de interviuri sau de voce din off, ce materiale de brand avem (logo, fonturi, culori, muzică) și cine aprobă versiunile. Un singur om care aprobă, cu feedback adunat de la colegi, scurtează proiectul cu săptămâni.',
        'At the first meeting, at your office or online, we clarify who appears in the video (founders, staff, clients, actors), whether you need interviews or a voice-over, what brand assets we have (logo, fonts, colours, music) and who approves each version. One approver who gathers feedback from colleagues shortens the project by weeks.',
      ),
      h2('Locații și logistică în București', 'Locations and logistics in Bucharest'),
      p(
        'Filmarea la birou e cea mai simplă: avem nevoie de acces cu o oră înainte, de o cameră liniștită pentru interviuri și de acordul colegilor care apar în cadru. Pentru filmări în spații publice din București ne ocupăm noi de autorizații, dar ele cer câteva zile, așa că trebuie planificate din pre-producție. Clădirile de birouri din Pipera și Floreasca au adesea reguli proprii de acces pentru echipament.',
        'Filming at your office is simplest: we need access an hour early, a quiet room for interviews and consent from colleagues who appear on camera. For filming in public spaces in Bucharest we handle the permits, but they take a few days, so they belong in pre-production. Office buildings in Pipera and Floreasca often have their own access rules for equipment.',
      ),
      h2('Planificați întâi variantele scurte', 'Plan the cut-downs first'),
      p(
        'Majoritatea oamenilor vă vor vedea video-ul pe telefon, fără sunet, în primele trei secunde din feed. De aceea planificăm de la început variantele verticale 9:16 și pătrate 1:1, cu subtitrări, nu le tăiem la final din filmul mare. Așa cadrele se filmează corect pentru fiecare format, iar mesajul apare din prima secundă.',
        'Most people will see your video on a phone, muted, in the first three seconds of their feed. That’s why we plan the 9:16 vertical and 1:1 square versions with subtitles from the start, rather than cutting them from the main film at the end. That way shots are framed correctly for each format and the message lands in the first second.',
      ),
      h2('Cât costă și cât durează', 'What it costs and how long it takes'),
      p(
        'La Lumenza, un pachet social (o jumătate de zi de filmare, 5 video-uri verticale) costă 900 €, un film de prezentare de 60–90 de secunde cu scenariu și o zi de filmare costă 2.500 €, iar o campanie de mai multe zile pornește de la 5.500 €. De la brief la filmare trec de obicei 1–2 săptămâni, iar primul montaj vine în 7 zile lucrătoare, cu două runde de modificări incluse.',
        'At Lumenza, a social package (half a day of filming, 5 vertical videos) costs €900, a 60–90 second presentation film with a script and a day of filming costs €2,500, and a multi-day campaign starts at €5,500. Brief to shoot usually takes 1–2 weeks, and the first cut arrives within 7 working days, with two rounds of changes included.',
      ),
      p(
        'Trimiteți-ne brief-ul, chiar și incomplet, prin formularul de contact: vă răspundem în 24 de ore cu întrebări și o ofertă.',
        'Send us your brief, even an unfinished one, through the contact form: we reply within 24 hours with questions and a quote.',
      ),
    ],
    faqs: [
      faq(
        'Ce trebuie să conțină brief-ul pentru un video de prezentare?',
        'What should a company video brief include?',
        'Obiectivul (ce vreți să facă oamenii după ce văd video-ul), publicul, mesajul principal într-o propoziție, canalele pe care va rula, termenul limită, bugetul aproximativ și câteva exemple de video-uri care vă plac.',
        'The goal (what you want people to do after watching), the audience, the main message in one sentence, the channels it will run on, the deadline, a rough budget and a few example videos you like.',
      ),
      faq(
        'Cât costă un video de prezentare a firmei în București?',
        'How much does a company video cost in Bucharest?',
        'La Lumenza, de la 900 € pentru un pachet de video-uri scurte pentru social media, 2.500 € pentru un film de prezentare de 60–90 de secunde și de la 5.500 € pentru o campanie de mai multe zile.',
        'At Lumenza, from €900 for a package of short social videos, €2,500 for a 60–90 second presentation film and from €5,500 for a multi-day campaign.',
      ),
      faq(
        'Cât durează realizarea unui video de prezentare?',
        'How long does a company video take to make?',
        'De obicei 1–2 săptămâni de la brief la filmare și încă 2–3 săptămâni pentru montaj și modificări. Primul montaj vine în 7 zile lucrătoare de la filmare.',
        'Usually 1–2 weeks from brief to shoot, then another 2–3 weeks for editing and changes. The first cut arrives within 7 working days of filming.',
      ),
    ],
    seo: {
      title: t('Brief video de prezentare firmă: model pe o pagină | Lumenza', 'How to Write a Company Video Brief (Template) | Lumenza'),
      description: t(
        'Cum scrieți brief-ul pentru un video de prezentare a firmei: model pe o pagină, întrebările de la prima întâlnire, prețuri și termene în București.',
        'How to write a company video brief: a one-page template, the questions we ask at the first meeting, and prices and timelines in Bucharest.',
      ),
    },
  },
  {
    id: 5,
    title: t(
      'Checklist de fotografie de produs pentru magazinele online din București',
      'Product photography checklist for Bucharest online shops',
    ),
    excerpt: t(
      'Ce pregătiți înainte de o ședință de fotografie de produs: produse, lista de cadre, cerințele eMAG și Amazon, imagini lifestyle și formatele de livrare.',
      'What to prepare before a product photoshoot: products, the shot list, marketplace requirements, lifestyle images and delivery formats.',
    ),
    body: [
      p(
        'Într-un magazin online, fotografia face munca vânzătorului: clientul nu poate atinge produsul, așa că decide după imagini. O ședință de fotografie de produs bine pregătită durează jumătate din timp și scoate imagini unitare, care arată bine una lângă alta în categorie. Iată ce să pregătiți înainte.',
        'In an online shop, the photo does the salesperson’s job: customers can’t touch the product, so they decide from the images. A well-prepared product shoot takes half the time and produces consistent images that look good side by side in a category. Here is what to prepare.',
      ),
      h2('Înainte de ședință', 'Before the shoot'),
      p(
        'Faceți o listă cu toate produsele, cu codul fiecăruia, și marcați-le pe cele noi sau cele care se vând cel mai bine: încep ele. Alegeți exemplare fără zgârieturi, etichete strâmbe sau ambalaje îndoite și trimiteți, dacă puteți, câte două bucăți din produsele delicate. Scoateți etichetele de preț și folia de protecție, cu excepția cazului în care face parte din produs.',
        'Make a list of every product with its code, and mark the new ones and the best-sellers: they go first. Choose items without scratches, crooked labels or dented packaging, and send two of anything delicate if you can. Remove price stickers and protective film unless it is part of the product.',
      ),
      h2('Lista de cadre', 'The shot list'),
      p(
        'Stabiliți de la început câte unghiuri vreți pentru fiecare produs (de obicei trei: față, profil și trei sferturi), ce detalii contează (textura, închiderea, eticheta) și dacă aveți nevoie de imagini cu produsul deschis sau la scară, lângă o mână. O listă clară de cadre e cel mai bun mod de a ține bugetul sub control.',
        'Decide up front how many angles you want for each product (usually three: front, side and three-quarter), which details matter (texture, closure, label) and whether you need shots of the product open or in scale, next to a hand. A clear shot list is the best way to keep the budget under control.',
      ),
      h2('Regulile marketplace-urilor', 'Marketplace rules'),
      p(
        'eMAG și Amazon cer pentru imaginea principală un fundal alb pur, fără text, logo-uri sau accesorii care nu sunt incluse în pachet, cu produsul ocupând cea mai mare parte a cadrului. Amazon cere ca produsul să acopere cel puțin 85% din imagine. Verificați ghidul actual al fiecărei platforme înainte de ședință, pentru că regulile se schimbă, și spuneți-ne pe ce marketplace-uri vindeți.',
        'eMAG and Amazon require a pure white background for the main image, with no text, logos or accessories that aren’t in the box, and the product filling most of the frame. Amazon asks for the product to cover at least 85% of the image. Check each platform’s current guidelines before the shoot, because rules change, and tell us which marketplaces you sell on.',
      ),
      h2('Imagini lifestyle', 'Lifestyle images'),
      p(
        'Packshot-urile pe alb vând pe pagina de produs, dar pe Instagram, în newsletter și în reclame funcționează imaginile lifestyle: produsul folosit, în context. Gândiți-vă la clientul ideal și la locul în care folosește produsul: o bucătărie luminoasă, un birou, o baie, o plimbare prin parc. Câteva imagini bune lifestyle pot fi folosite luni de zile în campanii.',
        'White packshots sell on the product page, but on Instagram, in newsletters and in ads, lifestyle images work best: the product in use, in context. Think about your ideal customer and where they use the product: a bright kitchen, a desk, a bathroom, a walk in the park. A few good lifestyle images can carry your campaigns for months.',
      ),
      h2('Formate și livrare', 'Formats and delivery'),
      p(
        'Spuneți-ne de la început dimensiunile de care aveți nevoie pentru magazin, marketplace-uri și reclame (pătrat, vertical 4:5, orizontal pentru bannere) și cum vreți denumite fișierele. Noi le denumim după codul produsului și unghi, ca să le puteți urca direct, fără să le redenumiți manual.',
        'Tell us up front which sizes you need for your shop, marketplaces and ads (square, 4:5 vertical, landscape for banners) and how you want files named. We name them by product code and angle, so you can upload them directly without renaming by hand.',
      ),
      h2('Cât costă fotografia de produs la Lumenza', 'What product photography costs at Lumenza'),
      p(
        'Pachetul Starter costă 300 € pentru până la 10 produse, cu 3 unghiuri fiecare, pe fundal alb. Pachetul Catalog costă 750 € pentru până la 40 de produse, plus 10 fotografii lifestyle, iar o campanie cu decoruri stilizate și model pornește de la 1.600 €. Aduceți produsele la studioul nostru din Sectorul 1 sau trimiteți-le prin curier.',
        'The Starter package costs €300 for up to 10 products, 3 angles each, on white. The Catalogue package costs €750 for up to 40 products plus 10 lifestyle photos, and a campaign with styled sets and a model starts at €1,600. Bring your products to our studio in Sector 1 or send them by courier.',
      ),
    ],
    faqs: [
      faq(
        'Ce fundal trebuie să aibă fotografiile de produs pentru eMAG?',
        'What background do product photos need for marketplaces like eMAG?',
        'Imaginea principală trebuie să fie pe fundal alb pur, fără text sau logo-uri, cu produsul ocupând cea mai mare parte a cadrului. Imaginile secundare pot fi lifestyle sau detalii.',
        'The main image must be on a pure white background, with no text or logos, and the product filling most of the frame. Secondary images can be lifestyle shots or details.',
      ),
      faq(
        'Câte fotografii trebuie să am pentru fiecare produs?',
        'How many photos do I need per product?',
        'De obicei trei unghiuri pe fundal alb (față, profil și trei sferturi), plus una sau două imagini cu detalii sau cu produsul folosit. Produsele mai scumpe sau mai complexe merită mai multe.',
        'Usually three angles on white (front, side and three-quarter), plus one or two detail or in-use shots. More expensive or complex products deserve more.',
      ),
      faq(
        'Cât costă fotografia de produs în București?',
        'How much does product photography cost in Bucharest?',
        'La Lumenza, de la 300 € pentru până la 10 produse și 750 € pentru până la 40 de produse cu 10 imagini lifestyle. Campaniile cu decoruri și model pornesc de la 1.600 €.',
        'At Lumenza, from €300 for up to 10 products and €750 for up to 40 products with 10 lifestyle images. Campaigns with styled sets and a model start at €1,600.',
      ),
    ],
    seo: {
      title: t('Checklist fotografie produs pentru magazin online | Lumenza', 'Product Photography Checklist for Online Shops | Lumenza'),
      description: t(
        'Ce pregătiți înainte de o ședință de fotografie de produs: lista de cadre, cerințele eMAG și Amazon, imagini lifestyle, formate și prețuri în București.',
        'What to prepare before a product photoshoot: the shot list, eMAG and Amazon rules, lifestyle images, file formats and prices in Bucharest.',
      ),
    },
  },
]

// ---------- Meta fixes (length) ----------
const postSeo: Array<{ id: number; locale: 'ro' | 'en'; description: string }> = [
  {
    id: 2,
    locale: 'ro',
    description: 'Cât costă un fotograf pentru aniversare sau petrecere în București în 2026: prețuri pe ore, ce primiți și cum alegeți pachetul potrivit.',
  },
]
const locationSeo: Array<{ id: number; locale: 'ro' | 'en'; title?: string; description?: string }> = [
  { id: 7, locale: 'ro', title: 'Fotograf Otopeni: corporate și petreceri | Lumenza' },
  {
    id: 6,
    locale: 'en',
    description: 'Photographer in Pipera and Voluntari: corporate events, office team headshots, family photoshoots and parties, with no travel fee from Bucharest.',
  },
]

// ---------- Team: no wedding wording ----------
const teamBio = {
  id: 1,
  bio: t(
    'Fotografiază și filmează de peste zece ani: evenimente, familii și proiecte comerciale în București, în Ilfov și în împrejurimi.\n\nPasiunea pentru fotografia wildlife l-a învățat răbdarea și reflexele de care ai nevoie la orice eveniment: să anticipezi momentul și să fii pregătit când se întâmplă, fie că e un copil care suflă în lumânări, un speaker pe scenă sau primul pas al unui bebeluș. Lucrează în română și în engleză, așa că și clienții și invitații veniți din străinătate se simt în largul lor.',
    'He has been photographing and filming for over ten years: events, families and commercial projects in Bucharest, Ilfov and beyond.\n\nA passion for wildlife photography taught him the patience and reflexes every event needs: anticipating the moment and being ready when it happens, whether it is a child blowing out candles, a speaker on stage or a baby’s first steps. He works in Romanian and English, so clients and guests from abroad feel at ease.',
  ),
  shortBio: t(
    'Peste 10 ani de fotografie și video la evenimente, ședințe foto de familie și proiecte comerciale în București și Ilfov, în română sau engleză.',
    'Over 10 years of photo and video for events, family photoshoots and commercial projects in Bucharest and Ilfov, in Romanian or English.',
  ),
}

// ---------- Placeholder images: wedding alt text out ----------
// These are plain grey placeholders still used as hero/cover images until real photos are uploaded.
const placeholderAlt: Record<number, T> = {
  2: t('Video de prezentare firmă și brand în București — Lumenza', 'Company and brand video in Bucharest — Lumenza'),
  3: t('Producție video în București — Lumenza', 'Video production in Bucharest — Lumenza'),
  5: t('Fotografie de produs în București — Lumenza', 'Product photography in Bucharest — Lumenza'),
  6: t('Fotograf și video botez în București — Lumenza', 'Christening photography and video in Bucharest — Lumenza'),
  7: t('Fotograf și videograf în București', 'Photographer and videographer in Bucharest'),
  8: t('Fotograf în Snagov: ședințe foto și petreceri la lac', 'Photographer in Snagov: lakeside photoshoots and parties'),
  9: t('Fotograf și videograf în județul Ilfov', 'Photographer and videographer in Ilfov County'),
  10: t('Fotograf în Corbeanca: ședințe foto de familie și petreceri', 'Photographer in Corbeanca: family photoshoots and parties'),
  11: t('Ședință foto la Palatul Mogoșoaia', 'Photoshoot at Mogoșoaia Palace'),
  12: t('Fotograf în Voluntari și Pipera: evenimente corporate și familie', 'Photographer in Voluntari and Pipera: corporate events and families'),
  15: t('Cât costă un fotograf la aniversare în București', 'How much a birthday party photographer costs in Bucharest'),
  17: t('Brief pentru video de prezentare firmă', 'Company video brief'),
  18: t('Checklist de fotografie de produs pentru magazinul online', 'Product photography checklist for online shops'),
  19: t('Lumenza — fotograf și videograf în București', 'Lumenza — photographer and videographer in Bucharest'),
}
/** Real photo that fits: the Romanian Athenaeum (media 65) for the Bucharest page and default share image. */
const ATHENAEUM = 65
const BUCHAREST_LOCATION = 1

// ---------- Apply ----------
const LOCALES = ['ro', 'en'] as const
const DRY = process.env.DRY === '1'
const db = process.env.DATABASE_URL ?? ''
const payload = await getPayload({ config })
const ctx = () => ({ disableRevalidate: true })
const log = (s: string) => console.log(DRY ? `[dry] ${s}` : s)
/** Google shows ~60 characters of a title and ~155–160 of a description. */
const check = (label: string, title: string, description: string) => {
  if (title.length > 60) console.warn(`  ! ${label}: title ${title.length} chars`)
  if (description.length < 120 || description.length > 160) console.warn(`  ! ${label}: description ${description.length} chars`)
}
log(`Target database: ${db.startsWith('file:') ? db : 'LIVE (remote)'}`)

const backup: Record<string, unknown> = {}
for (const locale of LOCALES) {
  backup[locale] = {
    services: (await payload.find({ collection: 'services', locale, where: { id: { in: services.map((s) => s.id) } }, depth: 0, limit: 20 })).docs,
    posts: (await payload.find({ collection: 'posts', locale, depth: 0, limit: 50, draft: true })).docs,
    locations: (await payload.find({ collection: 'locations', locale, depth: 0, limit: 50 })).docs,
    team: (await payload.find({ collection: 'team', locale, depth: 0, limit: 20 })).docs,
  }
}
if (!DRY) {
  const dir = path.resolve(process.cwd(), '.content-backups')
  await fs.mkdir(dir, { recursive: true })
  const file = path.join(dir, `seo-review-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  await fs.writeFile(file, JSON.stringify(backup, null, 1))
  log(`Backup written: ${file}`)
}

/** Copies the row ids the Romanian save created onto the English rows, so both languages share rows. */
const withIds = <R extends object>(rows: R[], saved: Array<{ id?: string | null }> | null | undefined) =>
  rows.map((r, i) => ({ id: saved?.[i]?.id ?? undefined, ...r }))

for (const s of services) {
  type Rows = Array<{ id?: string | null }> | null
  let saved = null as { highlights?: Rows; process?: Rows; faqs?: Rows } | null
  for (const locale of LOCALES) {
    const L = (v: T) => v[locale]
    const data = {
      tagline: L(s.tagline),
      excerpt: L(s.excerpt),
      intro: L(s.intro),
      keywords: s.keywords,
      seo: { title: L(s.seo.title), description: L(s.seo.description) },
      highlights: withIds(s.highlights.map((h) => ({ title: L(h.title), description: L(h.description) })), saved?.highlights),
      process: withIds(s.process.map((h) => ({ title: L(h.title), description: L(h.description) })), saved?.process),
      faqs: withIds(s.faqs.map((f) => ({ question: L(f.question), answer: L(f.answer) })), saved?.faqs),
    }
    check(`service ${s.id} ${locale}`, data.seo.title, data.seo.description)
    log(`Service ${s.id} (${locale}): ${data.seo.title} · ${data.highlights.length} highlights, ${data.process.length} steps, ${data.faqs.length} FAQs, ${data.keywords.length} keywords`)
    if (!DRY) saved = (await payload.update({ collection: 'services', id: s.id, locale, context: ctx(), depth: 0, data: data as never })) as unknown as typeof saved
  }
}

const textNode = (s: string) => ({ type: 'text', text: s, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const lexical = (blocks: Block[], locale: 'ro' | 'en') => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: blocks.map((b) =>
      'h2' in b
        ? { type: 'heading', tag: 'h2', children: [textNode(b.h2[locale])], direction: 'ltr', format: '', indent: 0, version: 1 }
        : { type: 'paragraph', children: [textNode(b.p[locale])], direction: 'ltr', format: '', indent: 0, version: 1, textFormat: 0, textStyle: '' },
    ),
  },
})

for (const post of posts) {
  let saved = null as { faqs?: Array<{ id?: string | null }> | null } | null
  for (const locale of LOCALES) {
    const words = post.body.map((b) => ('h2' in b ? b.h2 : b.p)[locale]).join(' ').split(/\s+/).length
    const data = {
      title: post.title[locale],
      excerpt: post.excerpt[locale],
      content: lexical(post.body, locale),
      faqs: withIds(post.faqs.map((f) => ({ question: f.question[locale], answer: f.answer[locale] })), saved?.faqs),
      seo: { title: post.seo.title[locale], description: post.seo.description[locale] },
      _status: 'published',
    }
    check(`post ${post.id} ${locale}`, data.seo.title, data.seo.description)
    log(`Post ${post.id} (${locale}): ${data.title} · ${words} words, ${data.faqs.length} FAQs`)
    if (!DRY) saved = (await payload.update({ collection: 'posts', id: post.id, locale, context: ctx(), depth: 0, data: data as never })) as unknown as typeof saved
  }
}

for (const fix of postSeo) {
  const doc = await payload.findByID({ collection: 'posts', id: fix.id, locale: fix.locale, depth: 0 })
  log(`Post ${fix.id} (${fix.locale}) description: ${fix.description.length} chars`)
  if (!DRY) await payload.update({ collection: 'posts', id: fix.id, locale: fix.locale, context: ctx(), depth: 0, data: { seo: { ...doc.seo, description: fix.description } } as never })
}
for (const fix of locationSeo) {
  const doc = await payload.findByID({ collection: 'locations', id: fix.id, locale: fix.locale, depth: 0 })
  const seo = { ...(doc as { seo?: object }).seo, ...(fix.title ? { title: fix.title } : {}), ...(fix.description ? { description: fix.description } : {}) }
  log(`Location ${fix.id} (${fix.locale}) SEO: ${fix.title ?? ''}${fix.description ? ` · description ${fix.description.length} chars` : ''}`)
  if (!DRY) await payload.update({ collection: 'locations', id: fix.id, locale: fix.locale, context: ctx(), depth: 0, data: { seo } as never })
}

for (const [id, alt] of Object.entries(placeholderAlt)) {
  for (const locale of LOCALES) if (!DRY) await payload.update({ collection: 'media', id: Number(id), locale, context: ctx(), depth: 0, data: { alt: alt[locale] } })
}
log(`Placeholder images re-described (no wedding wording): ${Object.keys(placeholderAlt).length}`)

log(`Bucharest location hero and default share image → Romanian Athenaeum photo (media ${ATHENAEUM})`)
if (!DRY) {
  await payload.update({ collection: 'locations', id: BUCHAREST_LOCATION, context: ctx(), depth: 0, data: { heroImage: ATHENAEUM } as never })
  await payload.updateGlobal({ slug: 'site-settings', context: ctx(), depth: 0, data: { defaultOgImage: ATHENAEUM } as never })
}

for (const locale of LOCALES) {
  log(`Team ${teamBio.id} (${locale}): bio without wedding wording`)
  if (!DRY) await payload.update({ collection: 'team', id: teamBio.id, locale, context: ctx(), depth: 0, data: { bio: teamBio.bio[locale], shortBio: teamBio.shortBio[locale] } as never })
}
process.exit(0)
