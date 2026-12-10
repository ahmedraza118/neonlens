/**
 * Fills Admin → Growth → Growth tasks with the studio's growth pipeline (OWNER-TODO.md, 10 Dec 2026):
 * what is done, what is left for the owner, and what Claude does next.
 *
 *   DRY=1 npm run growth:tasks   → prints what would be created
 *   npm run growth:tasks         → creates the tasks (a task whose title already exists is skipped,
 *                                  so it is safe to run again and never overwrites your edits)
 *
 * Needs the growth_tasks migration applied first (it runs on deploy).
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import type { GrowthTask } from '../src/payload-types'

type Task = Pick<GrowthTask, 'title' | 'status' | 'phase' | 'owner' | 'area'> & Partial<Pick<GrowthTask, 'details' | 'link' | 'notes' | 'due'>>

const REVIEW = 'https://g.page/r/CRz8tTDc9rfdEAE/review'
const GBP = 'https://www.google.com/local/business/2720968937059090637/editprofile/info?knm=0'

const tasks: Task[] = [
  // ── Done (10 Dec 2026) ─────────────────────────────────────────────
  { title: 'Hours 08:00–22:00 every day on site, Google and Bing', status: 'done', phase: 'week', owner: 'claude', area: 'google', notes: 'Holidays to 24 Jan set to 08:00–22:00 on Google. 24/7 online support on Google and the Contact page.' },
  { title: 'Google Business Profile: description, categories, service area', status: 'done', phase: 'week', owner: 'claude', area: 'google', notes: 'RO+EN description (no weddings), 4 categories, 20 service areas, Instagram linked.' },
  { title: 'Bing Webmaster: sitemaps + 70 URLs submitted', status: 'done', phase: 'week', owner: 'claude', area: 'indexing' },
  { title: 'Bing Places: import from Google profile (weekly sync)', status: 'waiting', phase: 'week', owner: 'claude', area: 'google', notes: 'Imported and verified 10 Dec. Bing publishes in 7–12 days.' },
  { title: 'Tourist landing page (EN + RO) live', status: 'done', phase: 'week', owner: 'claude', area: 'website', link: 'https://lumenza.ro/en/vacation-photographer-bucharest' },
  { title: 'llms.txt for AI assistants (hours, services, tourists)', status: 'done', phase: 'week', owner: 'claude', area: 'website', link: 'https://lumenza.ro/llms.txt' },
  { title: 'Site settings: Instagram, Google profile and review links', status: 'done', phase: 'week', owner: 'claude', area: 'website' },
  { title: 'Fix blank live admin (storage import map)', status: 'done', phase: 'week', owner: 'claude', area: 'website', notes: 'Both storage plugins are now always registered, so the admin import map is the same locally and on Vercel. Admin sign-in now lasts 30 days.' },
  { title: 'Team: add Iulian with real photos', status: 'done', phase: 'week', owner: 'both', area: 'website', link: 'https://lumenza.ro/echipa/iulian', notes: 'Iulian (10 years, RO+EN) live at /echipa/iulian with 2 real photos. Mani moved to /echipa/mani with SEO text (no unconfirmed claims). Iulian listed first.' },
  { title: 'Logo: L-camera mark, profile photos, covers', status: 'done', phase: 'week', owner: 'claude', area: 'facts', notes: 'Files in the repo folder brand/ (see brand/README.md). Header, footer, favicon, share image and Google logo data updated in code.' },
  { title: 'Links-in-bio page lumenza.ro/linkuri', status: 'done', phase: 'week', owner: 'claude', area: 'directories', link: 'https://lumenza.ro/linkuri', notes: 'Built: WhatsApp, booking, tourist page, services, prices, Google review and Maps, call, email, and every social account filled in Site settings.' },

  // ── Logo and social profiles (10 Dec) ──────────────────────────────
  { title: 'Push the logo and links page so they go live', status: 'todo', phase: 'week', owner: 'owner', area: 'website', details: 'Push the latest changes. Then check lumenza.ro: new logo in the header and browser tab, and lumenza.ro/linkuri works.' },
  { title: 'Instagram: new profile photo and bio link', status: 'todo', phase: 'week', owner: 'owner', area: 'directories', link: 'https://www.instagram.com/official.lumenza/', details: 'Profile photo: brand/png/profile-teal-1080.png. Bio link: https://lumenza.ro/linkuri. Bio idea: "Fotograf și videograf în București 📷 Ședințe foto · Evenimente · Branduri · Turiști · RO/EN".' },
  { title: 'Google profile: upload the new logo', status: 'todo', phase: 'week', owner: 'owner', area: 'google', link: GBP, details: 'Google Business Profile → Photos → Logo: brand/png/profile-teal-1080.png. Cover: a real work photo, not the logo.' },
  { title: 'Create TikTok account "Lumenza"', status: 'todo', phase: 'next', owner: 'owner', area: 'directories', details: 'Profile photo: brand/png/profile-teal-1080.png. Bio link: https://lumenza.ro/linkuri. Short behind-the-scenes clips work well.' },
  { title: 'Create YouTube channel "Lumenza"', status: 'todo', phase: 'next', owner: 'owner', area: 'directories', details: 'Profile photo: brand/png/profile-teal-1080.png. Banner: brand/png/youtube-banner-2560x1440.png. Link: https://lumenza.ro/linkuri.' },
  { title: 'Send Claude every new social account link', status: 'todo', phase: 'next', owner: 'both', area: 'directories', details: 'Claude adds each one in Admin → Business & SEO settings → Social. It then shows on lumenza.ro/linkuri and Google connects it to the business.' },
  { title: 'Confirm: Mani\'s real role and experience', status: 'todo', phase: 'week', owner: 'owner', area: 'facts', link: 'https://lumenza.ro/echipa/mani', details: 'His page now has general SEO text. Tell Claude his real role, years and specialities, or say to hide him.' },

  // ── Search Console ─────────────────────────────────────────────────
  {
    title: 'Google indexing: request the 11 remaining service pages',
    status: 'doing',
    phase: 'week',
    owner: 'claude',
    area: 'indexing',
    details:
      'Google allows only a few requests a day. Order: RO restaurants, RO birthdays, RO exhibitions, EN christening, EN family, EN birthday, EN restaurant, EN corporate, EN product, EN brand video, EN arts & culture. Ask Claude: "continue indexing".',
    notes: 'Done so far: RO Bucharest photoshoot, RO family, RO christening, both tourist pages, RO contact, EN Bucharest photoshoot.',
    link: 'https://search.google.com/search-console?resource_id=sc-domain%3Alumenza.ro',
  },

  // ── This week: owner ───────────────────────────────────────────────
  {
    title: 'Get the first 10 Google reviews from past clients',
    status: 'todo',
    phase: 'week',
    owner: 'owner',
    area: 'reviews',
    link: REVIEW,
    details:
      `Send every real past client the review link.\nRO: „Bună, [nume]! Mulțumim că ați lucrat cu Lumenza. Dacă v-au plăcut fotografiile, ne-ar ajuta enorm o recenzie scurtă pe Google: ${REVIEW} Mulțumim!”\nEN: "Hi [name]! Thank you for choosing Lumenza. If you liked your photos, a short Google review would help us a lot: ${REVIEW} Thank you!"\nReal clients only, no discounts or gifts in return. Write the number you have so far in Notes.`,
  },
  { title: 'Reply to every Google review', status: 'todo', phase: 'week', owner: 'both', area: 'reviews', details: 'Reply in the language of the review. Claude can draft replies.' },
  {
    title: 'Choose 60–80 real photos and send them to Claude',
    status: 'todo',
    phase: 'week',
    owner: 'owner',
    area: 'photos',
    details:
      'Only photos you own and clients agreed to publish (written OK for children). Folders: bucuresti-cuplu-turisti (15–20), familie-portret (10–15), botez (10–15), aniversari (8–10), evenimente-corporate (8–10), produs (6–10), restaurante-hoteluri (6–10), expozitii-cultura (6–8), video (2–3 clips/links), iarna-craciun (3–5), echipa (1–2), studio-locatie (2–4).',
    notes: 'Today: 137 of 146 site images are stock, 6 are placeholders.',
  },
  { title: 'Replace stock photos on the site with real ones', status: 'todo', phase: 'week', owner: 'claude', area: 'photos', details: 'After the photos arrive: upload to R2 with RO/EN descriptions, replace page by page (home, services, tourist page, areas, about).' },
  { title: 'Build the first portfolio projects (3–6)', status: 'todo', phase: 'week', owner: 'both', area: 'photos', details: 'For each: client OK, 10–20 photos, 2–3 lines on the session (type, place, date). Claude builds them in Admin → Projects.', link: 'https://lumenza.ro/admin/collections/projects' },
  { title: 'Google profile: cover and 10–20 work photos', status: 'todo', phase: 'week', owner: 'owner', area: 'google', details: 'Cover: best landscape photo. Mix of tourists, family, christening, events, product. Or send them to Claude to upload.', link: GBP },
  { title: 'Publish the winter / Christmas post before Christmas', status: 'todo', phase: 'week', owner: 'owner', area: 'website', due: '2026-12-15T00:00:00.000Z', details: 'Admin → Posts → "Ședință foto de iarnă și de Crăciun…": swap the cover for a real winter photo, click Publish (RO and EN). Then tell Claude to submit it to Google and Bing.', link: 'https://lumenza.ro/admin/collections/posts' },

  // ── This week: facts to confirm ────────────────────────────────────
  { title: 'Confirm: is "since 2016 / ten years" true?', status: 'todo', phase: 'week', owner: 'owner', area: 'facts', details: 'Shown on About and in structured data; also needed for Google "Opening date" and Airbnb/Flytographer (2+ years).' },
  { title: 'Decide: offer weddings or not', status: 'todo', phase: 'week', owner: 'owner', area: 'facts', details: 'Yes → Claude builds wedding pages (RO+EN); needs wedding photos. No → remove weddings from the team bio.' },
  { title: 'Confirm: online card deposit (Stripe) switched on?', status: 'todo', phase: 'week', owner: 'owner', area: 'facts' },
  { title: 'Confirm: group size limit per session?', status: 'todo', phase: 'week', owner: 'owner', area: 'facts', details: 'Are prices per session for any group, or up to N people?' },
  { title: 'Company legal name, CUI and J40 number for the site footer', status: 'todo', phase: 'week', owner: 'owner', area: 'facts', details: 'Romanian e-commerce law (Law 365/2002) asks online businesses to show them. Check with the accountant.' },
  { title: 'Decide: trips outside Bucharest (Peleș, Brașov, Bran, Snagov)?', status: 'todo', phase: 'week', owner: 'owner', area: 'facts', details: 'If yes, give the price; Claude adds a package to the tourist page.' },

  // ── Next 2 weeks ───────────────────────────────────────────────────
  { title: 'Apple Maps: sign in to Apple Business Connect', status: 'todo', phase: 'next', owner: 'both', area: 'google', link: 'https://businessconnect.apple.com', details: 'You sign in with an Apple ID and verify; Claude fills in hours, categories, description and links.' },
  { title: 'Localgrapher: apply (Instagram is enough)', status: 'todo', phase: 'next', owner: 'owner', area: 'platforms', link: 'https://www.localgrapher.com/become-a-photographer/' },
  { title: 'Airbnb Services: photography listing', status: 'todo', phase: 'next', owner: 'both', area: 'platforms', link: 'https://www.airbnb.com/help/article/1451', details: 'Needs 2+ years of photography work, 15+ portfolio photos, ID check. Claude writes the listing in English once you are signed in.' },
  { title: 'Flytographer: apply when the portfolio is strong', status: 'todo', phase: 'later', owner: 'owner', area: 'platforms', link: 'https://www.flytographer.com/join/', details: '2+ years of portrait experience, natural warm style, pro camera. Bucharest packages from about $325 / 30 min.' },
  { title: 'GetYourGuide / Viator supplier account', status: 'todo', phase: 'later', owner: 'owner', area: 'platforms', details: 'Needs CUI, insurance and a supplier account. Better once you have reviews.' },
  { title: 'Facebook page "Lumenza"', status: 'todo', phase: 'next', owner: 'owner', area: 'directories', details: 'Same name, phone 0757 097 435, hours 08:00–22:00 every day, website https://lumenza.ro, Instagram link. Profile photo: brand/png/profile-teal-1080.png. Cover: brand/png/facebook-cover-1640x624.png.' },
  { title: 'Directories: Cylex, Firmania, Pagini Aurii, ListaFirme', status: 'todo', phase: 'next', owner: 'owner', area: 'directories', details: 'Use exactly the same name, phone, website and hours everywhere.' },
  { title: 'Directory: Fotografi-Cameramani.ro profile', status: 'todo', phase: 'next', owner: 'owner', area: 'directories', link: 'https://www.fotografi-cameramani.ro' },
  { title: 'Google profile: opening date and attributes', status: 'todo', phase: 'next', owner: 'claude', area: 'google', link: GBP, details: 'After the start year is confirmed. Attributes: online appointments, appointment required, languages.' },
  { title: 'Google profile: booking link to /rezervare', status: 'todo', phase: 'next', owner: 'claude', area: 'google', link: GBP },
  { title: 'Google profile: add packages as products (with real photos)', status: 'todo', phase: 'next', owner: 'both', area: 'google', details: 'Bucharest €300 / €450 / €650 plus 1–2 per main service.' },
  { title: 'Google profile: 3–5 questions and answers', status: 'todo', phase: 'next', owner: 'claude', area: 'google', details: 'e.g. "Vorbiți engleză?", "Lucrați în weekend?", "Cât durează livrarea?"' },
  { title: 'Add real reviews to the site /recenzii page', status: 'todo', phase: 'next', owner: 'claude', area: 'reviews', details: 'After 3–5 real Google reviews and the clients\' OK.' },
  { title: 'Holiday hours: confirm 08:00–22:00 for Easter, 1 May, 1 June…', status: 'todo', phase: 'later', owner: 'claude', area: 'google', details: 'Google lists holidays only a few weeks ahead: Easter, 1 May, 1 June, 15 Aug, 30 Nov, 1 Dec.' },

  // ── Every week ─────────────────────────────────────────────────────
  { title: 'Weekly: ask each new client for a Google review', status: 'todo', phase: 'habit', owner: 'owner', area: 'reviews', link: REVIEW, details: '1–3 days after delivering the photos.' },
  { title: 'Weekly: 1 Google post with a real photo', status: 'todo', phase: 'habit', owner: 'both', area: 'google', details: 'An offer, a recent session or a tip. Send the photo; Claude writes the post.' },
  { title: 'Weekly: add 3–5 photos to the Google profile', status: 'todo', phase: 'habit', owner: 'owner', area: 'google', link: GBP },
  { title: 'Weekly: add 1 portfolio project to the site', status: 'todo', phase: 'habit', owner: 'both', area: 'photos' },
  { title: 'Weekly: 2–3 Instagram posts (lumenza.ro in bio)', status: 'todo', phase: 'habit', owner: 'owner', area: 'directories', link: 'https://www.instagram.com/official.lumenza/' },
  { title: 'Weekly: check Search Console and Bing, submit new pages', status: 'todo', phase: 'habit', owner: 'claude', area: 'indexing' },
]

const payload = await getPayload({ config })
const dry = process.env.DRY === '1'
const existing = await payload.find({ collection: 'growth-tasks', limit: 1000, depth: 0, pagination: false })
const have = new Set(existing.docs.map((d) => d.title))
let created = 0

for (const [i, task] of tasks.entries()) {
  if (have.has(task.title)) {
    console.log(`= skip (exists): ${task.title}`)
    continue
  }
  console.log(`${dry ? '~ would create' : '+ create'}: [${task.status}] ${task.title}`)
  if (!dry) {
    await payload.create({ collection: 'growth-tasks', data: { ...task, order: (i + 1) * 10 } })
    created++
  }
}
const missing = tasks.filter((t) => !have.has(t.title)).length
console.log(dry ? `\nDRY run: ${missing} task(s) would be created.` : `\nCreated ${created} task(s).`)
process.exit(0)
