# Lumenza growth and SEO plan (written 2026-12-10)

Goal: be the first result in Romania for photoshoots in Bucharest, and the studio that Google and AI
assistants (ChatGPT, Gemini, Claude, Perplexity) recommend to locals and to tourists, including
winter photoshoots.

## 0. Honest expectations

- **Nobody can put a site in first place in a few days.** Google takes weeks to months to trust a new
  domain. Anyone who promises page one in days is selling spam that later gets sites penalised.
- **What *can* happen in days:**
  - Google indexes the new pages.
  - The Google Business Profile starts showing in Maps.
  - Listings on tourist platforms go live.
  - The winter page catches this December's searches.
- **Realistic timeline:**
  - First local rankings for long, specific searches in 2–6 weeks. Examples: "ședință foto de iarnă
    București", "vacation photographer Bucharest", "fotograf botez Voluntari".
  - Competitive searches like "fotograf București" take 3–6+ months. They need real photos, reviews
    and links.
- **AI assistants copy what the web already says about you.** They recommend studios that appear in
  Google, Tripadvisor, directories and reviews. Lumenza has to exist in those places first.

## 1. Infrastructure verdict: Vercel + Cloudflare R2 is good, keep it

Checked live on 2026-12-10:
- **Pages:** `lumenza.ro` is served from Vercel's cache (`x-vercel-cache: HIT`). www redirects
  (308) to it, and canonical, sitemap and hreflang all match.
- **Images:** they come from `media.lumenza.ro` (R2 behind Cloudflare). They are served as cached
  WebP with a one-year cache (`cf-cache-status: HIT`). No Blob or `/api/media` loads remain.
- **Crawlers:** robots.txt, the sitemap (68 pages) and `/llms.txt` are all reachable. AI crawlers
  are allowed.
- **Code SEO is already strong:**
  - Romanian and English with hreflang.
  - LocalBusiness, Service, FAQ, Breadcrumb, Article, Video and Person structured data.
  - Image sitemap and per-area pages.

**No hosting change is needed for SEO.** The hosting is not what's holding the site back; the
content is (section 2).

## 2. What is actually holding the site back (fix in this order)

| # | Problem | Why it matters | Fix |
|---|---|---|---|
| 1 | **About 85% of the photos are stock photos.** Examples: 18 of 22 on the homepage, 56 of 60 on the Bucharest photoshoot page, 17 of 21 on the family page (file names like `pexels-...`). | Google knows these images exist on hundreds of sites, so they earn no image-search traffic. Clients and AI tools judge a photographer by original work, and stock photos on a photographer's site are a trust risk. | Replace them with Lumenza's own photos, starting with the homepage hero, the Bucharest photoshoot, family and christening pages. If no shoot exists for a service yet, do a free or discounted shoot with friends to build the portfolio. |
| 2 | **No portfolio projects** (the page is empty). | A photographer without a portfolio rarely gets clicks or AI mentions. | Publish 6–10 real projects. Each gets a short story, the location, the service and 10–20 photos. You send the photos; I write everything else. |
| 3 | **No reviews**, on the site or on Google. | Reviews matter most for Maps ranking and for whether AI tools recommend you. | Ask every past client for a Google review (I draft the message and link). Never post fake reviews. |
| 4 | **Prices look high for the market.** Family starts at €1,200 and birthdays at €800. Local competitors charge about 500–800 lei (€100–160) for a portrait or family shoot, and Flytographer starts at about $325. | Visitors who find you compare prices and leave. Google sees the short visits. | Your decision. Consider an entry package around €150–250 for family/portrait and a "visitor 1-hour" package around €200–300. |
| 5 | **Small content bugs:** "Product  Marketing Photography" (missing "&"). The christening excerpt says "From €450. From €450." The team profile still lists wedding photography as a skill. | These show in `/llms.txt` and in AI answers. | Fix them in the CMS (5 minutes, with your OK). |
| 6 | **Google still shows old snippets** ("Zece ani de nunți…", "Blog foto-video nuntă") and www URLs. | Searchers see outdated text. | Request reindexing in Search Console (step 1 of the 7-day plan). |

## 3. Tourists visiting Romania (the biggest opportunity)

Tourists don't search like locals. For "photographer Bucharest tourists" the top 10 are all booking
platforms: Flytographer, Tripadvisor, Localgrapher, Viator, GetYourGuide, Airbnb and LocalLens.
A small site won't outrank them soon, so **be on the platforms and on Google at the same time.**

1. **Listings on tourist platforms.** These are the fastest route to tourist bookings, and each one
   is also a link and a source AI tools quote.
   - **Airbnb Services** (photographers in Bucharest)
   - **GetYourGuide** and **Viator/Tripadvisor**, listed as a "private photoshoot" experience
   - Apply to **Localgrapher** and **Flytographer** as the local photographer.
   - You create the accounts and sign in yourself. I write every listing: title, description,
     itinerary, FAQ, photo picks and prices.
2. **A dedicated English landing page: "Vacation & travel photographer in Bucharest"**, with a
   Romanian version. It covers:
   - a 1-hour shoot, with pickup at your hotel or the Old Town
   - the Athenaeum, Calea Victoriei, Old Town, Stavropoleos and Carturesti Carusel
   - edited photos delivered in 48–72 h
   - proposals, honeymoons, families and solo travellers
   - a clear price and a WhatsApp button
   - an FAQ: what to wear, the weather, rain plan, payment in EUR.
3. **Romania beyond Bucharest. This needs your decision.** Do you travel for shoots?
   - Day trips to **Peleș Castle (Sinaia)**, **Brașov** and **Bran** are what tourists book most.
   - If yes, add a "Photoshoot at Peleș Castle / Brașov — day trip from Bucharest" page and
     platform listings.
   - If not, skip it. Pages for places you don't serve would be misleading.

## 4. Winter and Christmas: do it this week

People search for Christmas photoshoots right now, through about 25 Dec. The current results are
mostly studio Christmas sets. **Outdoor winter photos in the city are underserved.**
- A new page or post: **"Ședință foto de iarnă și Crăciun în București"**, plus an English
  version "Winter & Christmas photoshoot in Bucharest". It covers:
  - the Christmas Market in Piața Constituției, the Calea Victoriei lights, the Old Town at night,
    Herăstrău, and snow at Mogoșoaia and Snagov
  - a 45–60 minute package, what to wear, and the dates you have free
  - real winter photos if you have any.
- Each year, refresh it from November.
- Follow it with "Ședință foto de primăvară / Mărțișor" (February) and Easter.

## 5. Being recommended by AI assistants

AI assistants quote: (a) pages that answer a question directly; (b) consistent facts about the
business across many sites; (c) reviews and mentions on third-party sites.
- **(a) Already in place in the code:** `/llms.txt`, FAQ structured data and crawlers allowed.
  - I'll add a "for visitors" section and the winter offer to `/llms.txt`.
  - Each service page will open with one factual answer paragraph: who, what, where, from how
    much, how long, how fast the photos arrive.
- **(b) Same name, phone, area and site everywhere:**
  - Google Business Profile, Bing Places, Apple Business Connect
  - Romanian directories: Cylex, Paginiaurii, Firmo, Infoisinfo, Listafirme, necesit.ro (which
    ranks for "top 20 fotografi București")
  - Instagram, Facebook and Pinterest.
- **(c) Real third-party mentions:**
  - the tourist platforms above
  - a photo credit with a link from venues you shoot at
  - genuine answers (not spam) where travellers ask, e.g. "photographer in Bucharest" questions
    on Reddit r/bucharest and r/travel and Tripadvisor forums, posted by you as yourself.
- **Monthly check:** ask ChatGPT, Gemini, Claude and Perplexity "best photographer Bucharest for
  tourists", "ședință foto București" and "winter photoshoot Bucharest". Record whether Lumenza
  appears and which sources they cite, then get listed on those sources.

## 6. The next 7 days

| Day | Work | Who |
|---|---|---|
| 1 | Search Console: confirm the sitemap shows Success, remove the old www sitemap, request indexing for the homepage and the 9 service pages. Bing: same. Fix the content bugs in the CMS. | You sign in, I do the work in the browser pane |
| 1–2 | Write and publish the winter/Christmas page in Romanian and English. Update `/llms.txt`. | Me (you approve before publishing) |
| 2 | Google Business Profile: categories, all services with prices, service area, English description, photos, first post (the winter offer), review link. | You sign in, I fill it in |
| 2–3 | Send the review request to every past client. | I draft, you send |
| 3–4 | Write and publish the English and Romanian "Vacation photographer in Bucharest" landing page. | Me |
| 3–5 | Create listings on Airbnb Services, GetYourGuide, Viator and Tripadvisor, and apply to Localgrapher and Flytographer. | You create the accounts, I write and fill in the listings |
| 4–7 | Replace stock photos on the top pages with your own. Publish the first 3 portfolio projects. | You send photos, I build the pages |
| 5–7 | Directory listings: Bing Places, Apple Business Connect, Cylex, Paginiaurii, necesit.ro. | Me, with you approving each submission |

## 7. After the first week

- **Weekly:**
  - 1 blog post (Romanian and English), from the HANDOFF.md topic list plus tourist topics such as
    "Best photo spots in Bucharest for visitors" and "Proposal photographer Bucharest"
  - 5–10 new Business Profile photos and 1 post
  - reply to reviews
  - a short report on Search Console, GA4 and the Business Profile.
- **Monthly:**
  - 2–4 genuine new links or citations
  - the AI visibility check
  - an update to prices and FAQ.
- **Days 30–90:**
  - a page per area for the services that have real projects there
  - a page for proposals and honeymoons
  - seasonal pages (spring, Easter)
  - video on YouTube with the site linked.

## 8. What I need from you

1. **Sign-ins in the browser pane.** You type the passwords and codes yourself; I can't type
   passwords, but I can work once you're signed in.
   - Google Search Console
   - Google Business Profile
   - Bing Webmaster Tools
   - the Payload admin (`lumenza.ro/admin`)
   - later, the tourist platforms.
2. **Real photos**, as many as you have, grouped by shoot. Winter photos first.
3. **Decisions:**
   - prices (an entry and visitor package?)
   - whether you travel to Sinaia, Brașov or Bran
   - a list of past clients to ask for reviews.

## 9. Progress log

**2026-12-10**
- **Search Console:**
  - Removed the old www sitemap.
  - Requested indexing for the Bucharest photoshoot, family and christening pages. All three
    were "Discovered – currently not indexed".
  - Google's daily request limit was then reached. **To do tomorrow:** the other 6 Romanian
    service pages, then the English ones. Check the homepage, which is already indexed.
- **Bing:** both sitemaps read successfully (68 pages). Submitted 66 page URLs; Bing's index also
  feeds ChatGPT search and Copilot.
- **CMS text fixes:**
  - "Product & Marketing Photography" (the "&" was missing).
  - Removed the repeated "From €…" from the christening excerpt (English and Romanian) and the
    product excerpt (Romanian).
- **Site settings:** added the Instagram link, the Google Business Profile link and the review
  link (`https://g.page/r/CRz8tTDc9rfdEAE/review`).
  - Result: the reviews page now has a Google review button, and structured data `sameAs` lists
    Instagram and the Business Profile.
- **Google Business Profile:**
  - New description without weddings, mentioning tourists and winter shoots (live).
  - Added the categories Photography service, Commercial photographer and Video production
    service (pending Google review).
  - Added Voluntari, Pipera, Snagov and Corbeanca to the service area (pending review).
- **Winter post:** "Ședință foto de iarnă și de Crăciun în București" created as a **draft**
  (post 6, Romanian and English), using the script `npm run content:winter`.
  - Its cover is a placeholder (media 65). Swap in a real winter photo, then publish in
    /admin → Posts.

**Still open, needs the owner:**
- Opening hours do not match: the site says Mon–Fri 10–18, while the Business Profile says
  "Open 24 hours". Pick the real hours. Weekends matter for christenings and birthdays.
- The team profile has slug `iulian` but the name "Mani", and lists wedding photography skills.
  Confirm the name and whether to keep weddings in their bio.
- **Hours (decided by the owner):** open every day 08:00–22:00, plus online support 24/7 by phone, WhatsApp or email.
  - Business Profile: main hours set to 08:00–22:00 (pending Google review); online service hours set to 24/7.
  - Site settings: every day 08:00–22:00 (live on /contact and in structured data).
  - Code (needs deploy): an "Online support / Suport online" line on the contact page, and hours plus 24/7 support in /llms.txt.
- **Listings check (2026-12-10):**
  - Google Maps: listed as Photographer, "Closes 10 pm", no reviews.
  - Bing Maps: not listed. Bing search does not show lumenza.ro yet (pages submitted today).
  - Apple Maps: not listed.
  - No Romanian directories found that carry the phone number.
  - Google search snippets are stale: www URLs, "Luni–Vineri 10:00–18:00", and wedding mentions. They update as Google recrawls the apex pages.
  - Indexing request for /contact failed (daily quota); retry tomorrow.
- **To do:**
  - Bing Places: import from the Google Business Profile.
  - Apple Business Connect: the owner signs in with an Apple ID.
  - Directories: Cylex, Firmania, Paginiaurie, Facebook page.
- **Bing Places (2026-12-10):**
  - Imported from the Google Business Profile and verified. Weekly sync with Google is on.
  - Hours Sun–Sat 8 AM–10 PM; phone, website, categories, description, Instagram and WhatsApp all copied.
  - Status "Pending publish", with an expected time of 7–12 days.
  - The imported "Services provided" list includes items Lumenza may not offer: boudoir, school portraits, senior class, real estate, pets, weddings. It comes from the Google profile's services, so change it there.
- **Holiday hours:** the owner wants Lumenza open every day 8–22 with no holiday closures. Google holiday hours are set to 8 AM–10 PM for:
  - Dec 25 and 26, 2026
  - Jan 1, 2, 6, 7 and 24, 2027

  This is pending Google review. Repeat it each time Google lists new public holidays (Easter, May 1, Jun 1, Aug 15, Nov 30, Dec 1). The services list is kept as is (owner's decision).
- **Tourist landing page (code, needs deploy):**
  - URLs: `/en/vacation-photographer-bucharest` and `/fotograf-vacanta-bucuresti`.
  - The copy is in `src/content/visitors.ts`. Packages, prices and photos come from the Bucharest photoshoot service (id 7) in the CMS.
  - Linked from the footer and listed in the sitemap and `/llms.txt`. Has FAQ and Service structured data.
  - **After deploy:** request indexing for both URLs in Search Console and submit them in Bing Webmaster.
- Fixed "1 hours coverage" → "1 hour coverage" (and "1 oră" in Romanian) on package cards.
- **Deployed:** the tourist page, the 24/7 support line and the llms.txt changes are live.
  - Bing: submitted both tourist URLs and both contact pages.
  - Google: requested indexing for `/en/vacation-photographer-bucharest`, `/fotograf-vacanta-bucuresti` and `/contact`.
  - Still to request on Google: the remaining Romanian service pages (corporate, birthdays, exhibitions, product, restaurants, video) and the English service pages.
- **Google index status of service pages (2026-12-10 evening):**
  - Indexing requested today for `/en/services/bucharest-photoshoot`. The daily limit was then reached again.
  - Already indexed: RO corporate, RO product, RO video.
  - **Request tomorrow, in this order:**
    1. RO restaurants (unknown to Google)
    2. RO birthdays (discovered, not indexed)
    3. RO exhibitions (discovered, not indexed)
    4. EN christening (old "page with redirect"; it returns 200 now)
    5. EN family (discovered)
    6. EN birthday (discovered)
    7. EN restaurant (discovered)
    8. EN corporate, product, brand video and arts & culture (all unknown)

**2026-12-12**
- Prices removed everywhere (pages, chat, structured data, 4 blog posts). The booking form is now a flexible request with email and phone required. Code changes go live with the next deploy; the blog posts are already changed in the CMS.
- Site settings (live): Instagram `lumenza.ro`, TikTok `@lumenza.ro` and YouTube `@lumenzaframes` saved. They show in the footer, on /links and in `sameAs`. The About photo is now Mani instead of the placeholder (media 20).
- Code (needs deploy): the About hero is a 2×2 grid of the service cover photos, with placeholders skipped.
- Placeholders still live (real photos needed):
  - Location heroes: Snagov, Ilfov, Corbeanca, Mogoșoaia, Voluntari.
  - Homepage hero/share image (media 21).
  - Service covers: brand video, corporate event, product, christening.
  - Winter post cover (media 65).
- **After the deploy:**
  - Google: request indexing for /rezervare, /en/book, /despre-noi, /en/about, the 4 rewritten posts, then the service-page list from 2026-12-10.
  - Bing: resubmit the same URLs.
- **After the push (2026-12-12):**
  - The deploy is live with no prices; the About page grid is live.
  - Google Business Profile: categories, service areas and hours are all approved now. Social profiles were updated to Instagram `lumenza.ro`, TikTok and YouTube (pending Google review, about 10 minutes). Bing Places copies them in its weekly sync.
  - Google indexing: `/rezervare` was requested; the daily limit was reached right after.
  - **Next Google requests, in order:**
    1. `/`
    2. `/en/book`
    3. `/despre-noi`
    4. `/blog/cat-costa-sedinta-foto-bucuresti`
    5. RO restaurants, birthdays and exhibitions
    6. The EN service pages
  - IndexNow added. The key file is `public/bd45f9b41649ca35b7baa07d1512d526.txt`, excluded from the proxy. After it deploys, run `npm run indexnow` to send every sitemap URL to Bing/Yandex in one call, and again after any content change.
  - Bing Webmaster and Bing Places sign-in in the browser pane needs the owner to click "Sign in with Google" (the popup is blocked for automated clicks).
- **IndexNow live (2026-12-12):** the key file is served, and `npm run indexnow` sent all 72 sitemap URLs. The reply was 202 Accepted (Bing checks the key, then crawls). Rerun it after publishing or changing content.
- **Brand search fix (code, needs deploy):** searching "lumenza" on Google showed only other brands (Indian hardware, US lamps, a magazine). The home titles now start with the brand: "Lumenza: fotograf și videograf în București" / "Lumenza: Photographer & Videographer in Bucharest". The descriptions name Lumenza, and the WebSite structured data has `alternateName` (Lumenza București, Lumenza Foto Video, lumenza.ro). **After deploy:** request indexing for `/` and `/en` first, then run `npm run indexnow`.

**2026-12-12 (daily run, morning)**
- **Google indexing requested (9 accepted):** `/`, `/en`, `/en/book`, `/despre-noi`, `/blog/cat-costa-sedinta-foto-bucuresti`, and EN christening, family, restaurant and corporate.
  - Failed: EN product ("Quota Exceeded").
  - Now indexed without a request: RO restaurants, birthdays and exhibitions; EN birthday and arts & culture.
  - `/en` was not indexed: Google still had the old "page with redirect" result. It returns 200 now.
- **Bing:** the brand fix is live, so `/` and `/en` were sent with IndexNow (200 OK).
- **Search Console, last 7 days vs the 7 before:** 0 clicks (0), 59 impressions (0), average position 59.8 (no data before).
  - Queries: "fotograf evenimente corporate" 9 impressions, position 77.9; "lumenza" 5, position 7; "fotograf produse bucuresti" 4, position 66.
  - Pages: `/` 15 impressions, position 22.4; RO corporate 11, position 71.6. Old www, pricing and wedding URLs still appear; the pricing and wedding ones redirect.
  - Indexing report: still "Processing data", so no indexed/not-indexed counts yet. Sitemap: Success, read Dec 11, 74 pages. No manual actions or security issues.
- **Business Profile:** first review, 5 stars, in English, from a tourist (total 1). No reply posted. Social links show Instagram `lumenza.ro`, TikTok and YouTube; no pending edits shown. Questions were not checked.
- **Live checks:** all pages return 200 and the home title contains "Lumenza".
  - **Prices check failed:** the inquiry form still has a "Buget" menu with euro ranges ("Sub 1.000 €" … "Peste 5.000 €"). Seen live on `/contact`; the same form is used by the home, service, location and blog templates. It loads in the browser, so curl finds it only in the page scripts. Source: `budgets` in `src/i18n/dictionaries/{ro,en}.ts`, shown by `src/components/InquiryForm.tsx`. Not changed in this run.
- **Next Google requests, in order:**
  1. EN product, then EN brand video
  2. `/en/about`
  3. RO posts: `cat-costa-fotograf-aniversare-petrecere-bucuresti`, `brief-video-prezentare-firma-bucuresti`, `checklist-fotografie-produs-magazin-online`
  4. The EN versions of the 4 rewritten posts
  5. Recheck `/en`, `/en/book` and `/despre-noi`
- **Drafts for the owner (not posted):**
  - Review reply: "Thank you so much, Ameni! It was a pleasure photographing you during your visit to Bucharest, and we're so happy you love the photos. We hope to see you here again!"
  - Business Profile post: "Iarna în București arată frumos în fotografii: lumini pe străzi, Centrul Vechi seara și Ateneul Român. Facem ședințe foto de iarnă și de Crăciun pentru familii, cupluri și vizitatori, în română și engleză. Suntem disponibili în fiecare zi, între 8:00 și 22:00, inclusiv de sărbători. Alege data și locul care ți se potrivesc, iar noi te ghidăm pe tot parcursul ședinței. / Winter photoshoots in Bucharest for families, couples and visitors, every day, in English too. Rezervă / Book: https://lumenza.ro/rezervare". Photo: a real evening shot of a couple or family in the Old Town or at the Ateneu, with their permission.
- **Open owner actions:**
  - Post the review reply and ask 2 more past clients for a review.
  - Decide on the euro budget menu in the form.
  - Send real winter photos (post cover, then publish post 6) and replace the other placeholders.
  - Confirm the team name and slug. Create the Apple Business Connect and directory accounts.

**2026-12-13 (daily run, morning)**
- **Google indexing:** none accepted. EN product failed on the first try ("Oops! Something went wrong"), so the run stopped there. Yesterday's 9 requests were also made in the morning; a later start may help.
  - Yesterday's requests are working: `/en`, `/en/book` and `/despre-noi` are now indexed.
  - Not indexed yet: EN product (unknown to Google), EN brand video (discovered), `/en/about` (old "page with redirect" result from Nov 17).
- **Bing:** `/contact`, `/en/contact`, `/rezervare`, `/en/book`, `/confidentialitate` and `/en/privacy` sent with IndexNow (200 OK), because the 12 Dec evening deploys changed the forms and the privacy text.
- **Search Console, last 7 days vs the 7 before:** 0 clicks (0), 90 impressions (0), average position 59.4 (no data before). Yesterday's 7-day reading was 59 impressions, position 59.8.
  - Queries: "fotograf evenimente corporate" 12 impressions, position 78.8; "fotograf produse bucuresti" 7, position 68.6; "lumenza" 6, position 6 (was 7).
  - Pages: `/` 19 impressions, position 24.4; RO corporate 14, position 73.7. Old www, pricing and wedding URLs still appear.
  - Indexing report: still "Processing data", no counts. Sitemap: Success, read Dec 12, 72 pages. No manual actions or security issues.
- **Business Profile:** 1 review, 5.0, no new ones. The reply to it is posted. No pending edits shown. Questions were not checked.
- **Live checks:** all passed. The euro budget menu is gone; the form now has an optional free-text budget field.
- **Next Google requests, in order:**
  1. EN product, then EN brand video
  2. `/en/about`
  3. RO posts: `cat-costa-fotograf-aniversare-petrecere-bucuresti`, `brief-video-prezentare-firma-bucuresti`, `checklist-fotografie-produs-magazin-online`
  4. The EN versions of the 4 rewritten posts
  5. Recheck EN christening, family, restaurant and corporate (requested 12 Dec)
- **Growth idea: free Cylex listing** (https://www.cylex.ro/, "Înregistrare"). Draft, not submitted:
  - Name: Lumenza. Phone: 0757 097 435. Website: https://lumenza.ro/. Hours: every day 08:00–22:00. Category: Fotograf / Servicii foto-video. Area: București and Ilfov.
  - Text: "Lumenza este un studio foto-video din București. Facem ședințe foto de familie, cuplu și portret, ședințe foto în oraș pentru localnici și turiști, fotografii la aniversări și botezuri, evenimente corporate și culturale, fotografie pentru restaurante, hoteluri și produse, plus video de prezentare pentru firme. Lucrăm în București și Ilfov, în română și engleză, în fiecare zi între 8:00 și 22:00. Trimite o cerere de rezervare pe https://lumenza.ro/rezervare."
- **Open owner actions:**
  - Create the Cylex listing; ask 2 past clients for a review.
  - Publish the winter Business Profile post (draft under 12 Dec), if not done yet.
  - Send real winter photos (post cover, then publish post 6) and replace the other placeholders.
  - Confirm the team name and slug. Create the Apple Business Connect account.

**2026-12-14 (daily run, morning)**
- **Google indexing requested (13 accepted):**
  - EN product, EN brand video, `/en/about`, `/en/contact`.
  - `/portofoliu` and `/en/portfolio`. Google's copy of `/portofoliu` was from Nov 19, when the page still had a "noindex" tag. The live pages no longer have it.
  - RO posts: `cat-costa-fotograf-aniversare-petrecere-bucuresti`, `brief-video-prezentare-firma-bucuresti`, `checklist-fotografie-produs-magazin-online`.
  - EN posts: `photoshoot-cost-bucharest`, `birthday-party-photographer-cost-bucharest`, `how-to-brief-company-video-bucharest`, `product-photography-checklist-bucharest`.
  - Failed: `/zone/bucuresti` ("Quota Exceeded"), so the run stopped there.
  - Now indexed: EN family, `/en/vacation-photographer-bucharest`, `/fotograf-vacanta-bucuresti`.
  - Requested 12 Dec, still not indexed: EN christening, restaurant and corporate. Wait, do not request again yet.
- **Bing:** skipped; no new commits or sitemap changes since yesterday's submission.
- **Search Console, last 7 days vs the 7 before:** 0 clicks (0), 130 impressions (0), average position 59.4 (no data before). Yesterday's 7-day reading was 90 impressions, position 59.4.
  - Queries: "fotograf evenimente corporate" 13 impressions, position 79.2; "lumenza" 10, position 4.9 (was 6); "fotograf produse bucuresti" 9, position 67; "sedinta foto" 9, position 92.9; "event photography" 4, position 21.8.
  - Pages: RO product 24 impressions, position 69.6; `/` 23, position 23.8; RO corporate 15, position 74.4. The old wedding page still gets 15; it redirects.
  - **Indexing report (first counts, data from Dec 11):** 79 indexed, 88 not indexed. Both counts include old www addresses.
    - Reasons: noindex 36, alternate page with canonical 28, redirect 20, crawled but not indexed 4.
    - The noindex ones are old wedding pages, service × area pages (noindex on purpose), the client area, and the old portfolio copies above.
    - Of the 4 crawled ones, `/en`, `/en/book` and `/despre-noi` were already seen as indexed on 13 Dec; the fourth is the old www RSS feed.
  - Sitemap: Success, read Dec 13, 72 pages. All 72 return 200 and none has a noindex tag. No manual actions or security issues.
- **Business Profile:** 1 review, 5.0, no new ones, already replied. No pending edits shown. Questions were not checked.
- **Live checks:** all passed (200s, title, no prices).
- **Next Google requests, in order:**
  1. `/zone/bucuresti`
  2. `/en/services`
  3. `/en/locations/bucharest`
  4. `/en/blog/best-photoshoot-locations-bucharest-ilfov`
  5. Recheck EN christening, restaurant and corporate, then today's 13
  6. Inspect the other area pages (RO and EN), `/en/faq`, `/en/team` and `/en/blog`; request those not indexed
- **Growth idea: review request to past clients.** Draft, not sent. Send it to every past client, not only the happiest ones, and offer nothing in return (Google's rules).
  - RO: "Bună, [nume]! Îți mulțumim că ai ales Lumenza pentru [ședința foto / eveniment]. Ne-ar ajuta mult dacă ai scrie câteva cuvinte pe Google despre cum a fost: ce am fotografiat, unde și cum ți s-a părut experiența. Durează un minut: https://g.page/r/CRz8tTDc9rfdEAE/review. Mulțumim din suflet! Echipa Lumenza"
  - EN: "Hi [name]! Thank you for choosing Lumenza for your [photoshoot / event]. It would help us a lot if you wrote a few words on Google about how it went: what we photographed, where, and how you found the experience. It takes a minute: https://g.page/r/CRz8tTDc9rfdEAE/review. Thank you so much! The Lumenza team"
- **Open owner actions:**
  - Send the review request to at least 2 past clients.
  - Create the Cylex listing (text under 13 Dec) and publish the winter Business Profile post (text under 12 Dec), if not done yet.
  - Send real winter photos (post cover, then publish post 6 before Christmas) and replace the other placeholders.
  - Confirm the team name and slug. Create the Apple Business Connect account.

**2026-12-15 (daily run, morning)**
- **Google indexing:** none accepted. `/zone/bucuresti` (confirmed at the top, "URL is not on Google", unknown to Google) got "Quota Exceeded" on the first try, so the run stopped. Yesterday's 13 requests seem to still count; the quota looks like a rolling 24 hours.
- **Bing:** skipped; no new commits and no CMS changes logged since the last submission.
- **Search Console:** the data has not refreshed since yesterday. 0 clicks, 130 impressions, average position 59.4 (7 days; 0 the 7 before). Same top queries: "fotograf evenimente corporate" 13 impressions, position 79.2; "lumenza" 10, position 4.9. Indexing: 79 indexed, 88 not indexed, same 4 reasons. No manual actions.
- **Business Profile:** 1 review, 5.0, already replied; no new reviews. New: Google changed the chat options by itself and now lists a WhatsApp link (`wa.me/40757097435`) next to SMS. Questions were not checked.
- **Live checks:** all passed (200s, title "Lumenza: fotograf și videograf în București", no prices on /, /en, /rezervare, /servicii).
- **Next Google requests, in order (start later in the day, after 24 h from yesterday's requests):** unchanged from 14 Dec: `/zone/bucuresti`, `/en/services`, `/en/locations/bucharest`, `/en/blog/best-photoshoot-locations-bucharest-ilfov`, then the rechecks and the other area pages.
- **Growth idea: blog post for the top query.** "fotograf evenimente corporate" is the query with the most impressions, and December is party season. Draft topic, not written:
  - RO: "Fotograf pentru petrecerea de Crăciun a firmei în București: ce să pregătești" (`/blog/fotograf-petrecere-craciun-firma-bucuresti`). Sections: when to book; a shot list (team photo early, before the room gets busy; speeches; awards; candid moments; decor and branding); light in restaurants and hotel ballrooms; photos for LinkedIn and the internal newsletter the next day; how to send a booking request. Link to the RO corporate page and `/rezervare`.
  - EN: "Company Christmas party photographer in Bucharest: a planning checklist" (`/en/blog/company-christmas-party-photographer-bucharest`), same outline.
  - Use real photos from a past corporate event only. Needs to go live this week to be useful before Christmas.
- **Open owner actions:**
  - Check the WhatsApp link Google added to the profile; keep it only if that number is on WhatsApp.
  - Send the review request (text under 14 Dec) to at least 2 past clients.
  - Create the Cylex listing (text under 13 Dec) and publish the winter Business Profile post (text under 12 Dec), if not done yet.
  - Say yes or no to the corporate Christmas party post; send real winter photos for post 6.
