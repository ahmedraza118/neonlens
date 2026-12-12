# Lumenza (lumenza.ro): handoff for the SEO and growth agent

Last updated: 2026-12-10. This file is for a Claude Code agent taking over daily SEO, traffic growth
and AI-search visibility for **lumenza.ro**, a photo and video studio in Bucharest and Ilfov.
Read this whole file before doing anything, then read `AGENTS.md`.

---

## 1. Ground rules (from the owner)

- **Never run `git commit` or `git push`.** The owner commits and pushes. Make changes, run the
  checks, then list the changed files for them.
- **Never type passwords, API keys, tokens or one-time codes** into any form. The owner signs in and
  pastes secrets themselves. Never print secret values in chat or logs.
- **Ask before outward-facing actions:** publishing or deleting content in the CMS, changing
  DNS, domains or environment variables, submitting forms, creating accounts, contacting anyone,
  replying to reviews. Show the draft first.
- **Never delete media files** in R2 or Vercel Blob without the owner's explicit OK.
- Romanian is the main language of the site and of the customers; English is secondary.
- This repo uses **Next.js 16**, which differs from older versions. Read the guides in
  `node_modules/next/dist/docs/` before writing Next.js code (see `AGENTS.md`).

---

## 2. What the site is

- **Business:** Lumenza, a photo and video studio in București. It covers Otopeni, Voluntari and
  Pipera, Mogoșoaia, Corbeanca, Ilfov County and Snagov.
- **Services (9):**
  - exhibitions and cultural events
  - birthdays and parties
  - Bucharest photoshoots
  - family and portrait
  - restaurants, hotels and venues
  - company and brand video
  - corporate events
  - product photography
  - christenings (botez)
- **Not offered any more:** weddings. They were deliberately removed in an earlier SEO refresh.
- **Stack:**
  - Next.js 16.4 (App Router) with Payload CMS 3.94 for the admin and content.
  - The database is libSQL/Turso in production and SQLite (`./neonlens.db`) locally.
  - The site is in two languages: Romanian at `/`, English at `/en/...`.
- **Key code:**
  - `src/lib/seo.ts`: metadata, canonical tags, hreflang, Open Graph (OG) images.
  - `src/lib/jsonld.ts`: schema.org structured data (LocalBusiness, Service, FAQ, Breadcrumb,
    Article, VideoObject).
  - `src/app/sitemap.ts`: the sitemap, with hreflang and image entries.
  - `src/app/robots.ts`: robots.txt.
  - `src/app/llms.txt/route.ts`: `/llms.txt`, a summary of the business for AI models.
  - `src/app/og/route.tsx`: generates the social-share images.
  - `src/lib/media-url.ts`: builds media URLs, both for the page and absolute ones for SEO.
  - `src/lib/storage.ts`: chooses where uploads are stored (Cloudflare R2, Vercel Blob, or local
    disk).
  - `scripts/`: content and SEO scripts (`content-inventory.ts`, `seo-content-fixes.ts`,
    `growth-report.ts`, `generate-alt-text.ts`, `content-refresh/`, ...).
  - `.claude/agents/`: specialist agents. Use them: `growth-director`, `local-seo-strategist`,
    `content-strategist`, `reputation-manager`, `analytics-analyst`, `conversion-optimizer`,
    `performance-engineer`, `competitor-scout`, `lead-followup-agent`, `chatbot-trainer`.
- **Checks before handing work back:**
  - `npx tsc --noEmit`
  - `npx eslint <changed files>`
  - `npm test` (45 tests passing as of this handoff)
  - `npm run build` for anything risky.
- **Local preview:** `.claude/launch.json` has `neonlens-dev` (port 3000). The local database
  lacks a recent migration, so some pages error locally; production is fine.

---

## 3. Infrastructure, as it is now

### Domains and DNS
- **`https://lumenza.ro` is the main domain.** `www.lumenza.ro` redirects to it with a 308
  (permanent) redirect, set in Vercel → Domains.
  - Canonical tags, hreflang, the sitemap, robots.txt and the structured data all use
    `https://lumenza.ro`, controlled by `NEXT_PUBLIC_SERVER_URL`.
  - Keep it this way. Do not switch to www.
- **DNS is on Cloudflare** (Free plan, nameservers `hattie` and `yahir.ns.cloudflare.com`).
  The domain itself is registered with a third-party .ro registrar.
  - `lumenza.ro` and `www`: CNAME to Vercel (`d49e87d3d43c3d5c.vercel-dns-017.com`), set to
    **DNS only** (grey cloud). Never turn on Cloudflare's proxy for them: Vercel serves the site
    and handles HTTPS.
  - `media`: the R2 custom domain (proxied, orange cloud), which Cloudflare manages.
  - TXT `google-site-verification=…`: verifies the Search Console domain property. Never remove
    it.
- **Vercel DNS still holds old records.** These were the nameservers before Cloudflare.
  - It has a wildcard record plus an A record `media` → `172.67.171.10`, which was added so
    out-of-date DNS servers stayed correct during the switch.
  - These are harmless. They can be removed after 2026-12-17, once the switch has fully settled.

### Media storage
- **Cloudflare R2**, set up 2026-12-10. It replaced Vercel Blob to stay within Vercel's free
  plan.
  - Bucket `lumenza-media` holds public site media and is served at
    `https://media.lumenza.ro/<_objectKey>/<filename>`.
  - Cloudflare caches every file at its edge. A Cache Rule targets the `media.lumenza.ro` host,
    and files are sent with `Cache-Control: public, max-age=31536000, immutable`.
  - Bucket `lumenza-private` holds private client galleries (prefix `private/`). It has no public
    access; files are only served through Payload's access-checked API.
  - Admin uploads go directly from the browser to R2 using presigned upload links. CORS allows
    `lumenza.ro`, `www.lumenza.ro` and `localhost:3000`.
- **Vercel Blob** still holds the original copy of every file (~590 MB) as a backup.
  - Do not delete it before about 2026-12-24, and only with the owner's OK.
  - After that, deleting it frees Vercel's 1 GB Blob quota.
- **Pages never use Vercel's image optimizer.**
  - Pages use Payload's pre-made WebP sizes (480, 960 and 1920 px) through
    `src/components/MediaImage.tsx`.
  - Upload-time sizes are defined in the Media collection: `thumb`, `card`, `large`, and `og`
    (1200×630 JPEG).
- **To copy or check media between stores:**
  `node --env-file=.env.r2.local scripts/copy-media-to-r2.mjs [--check]`.

### Environment variables (Vercel, Production)
- The R2 variables:
  - `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`
  - `R2_BUCKET=lumenza-media`, `R2_PRIVATE_BUCKET=lumenza-private`
  - `NEXT_PUBLIC_MEDIA_BASE_URL=https://media.lumenza.ro`
- Also present: `NEXT_PUBLIC_GA_ID` (Google Analytics 4), `CRON_SECRET`, the database variables,
  `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, and others.
- Local copies of the R2 variables are in `.env.r2.local`, which git ignores. Never commit it or
  print its values.
- **If all R2 variables are removed,** the site falls back to Vercel Blob. Rolling back means
  removing the R2 variables, then redeploying.

### Hosting decision
- **Keep the site on Vercel, with Cloudflare for DNS, R2 and the media CDN.**
- Moving the whole app to Cloudflare Workers is not practical for free (checked 2026-12-12):
  - The free plan allows 10 ms of CPU per request; our pages and Payload's admin often need a
    second or more.
  - Payload's image resizing (`sharp`) doesn't run on Workers.
- Vercel Hobby is officially for non-commercial use. Upgrade to Pro when the business has steady
  clients.

### Vercel CPU limit (Fluid Active CPU)
- On 2026-12-12 the free plan's CPU time was at 90% (3 h 37 min of 4 h in 30 days), growing about
  11 minutes a day. Photo-related limits had almost stopped growing after the move to R2.
- Main causes: every page was rebuilt hourly, and the portfolio, team and booking pages ran on
  the server at every visit.
- Fix, live only after the next push:
  - Pages are rebuilt once a day (`revalidate = 86400`). Saving in the admin still refreshes the
    whole site at once; saving a booking refreshes the booking page.
  - Filters (`?service=`, `?type=video`, `?role=`) have their own pre-built pages, chosen in
    `src/proxy.ts` (`src/lib/filtered-pages.ts`). **Don't read `searchParams` in a page**: it makes
    that page run on every visit.
  - The booking form reads the link's choices and works out the first free day in the browser.
- **Scripts run on this computer write to the live database but can't refresh the site.** After
  one, push, or press Save on Business & SEO settings in the admin. Otherwise the change can
  take a day or more to show.
- [ ] 1–2 days after the push, check Vercel → Usage → Fluid Active CPU: it should be well below 11
  minutes a day. If it isn't, look next at `/api/pulse` and the admin.

### Analytics and tools already connected
- **Google Search Console:** domain property `sc-domain:lumenza.ro`, verified by the DNS TXT
  record.
  - Sitemap `https://lumenza.ro/sitemap.xml` was submitted on 2026-12-10. It first showed
    "Couldn't fetch", which normally clears on its own. **Check that it says Success.**
  - The old `https://www.lumenza.ro/sitemap.xml` entry can be deleted.
- **Bing Webmaster Tools:** site `https://lumenza.ro/`, with the same sitemap submitted
  2026-12-10 (Processing). The old www sitemap entry can be removed.
- **Google Analytics 4** with Consent Mode v2, plus **Vercel Web Analytics** and
  **Speed Insights**. All three are in `src/components/Analytics.tsx`.
- **Google Business Profile** exists. Improving it is still open (see §5).

---

## 4. What was done on 2026-12-10

1. Connected the analytics and SEO tools: Search Console, GA4, Vercel Analytics and Speed
   Insights, Bing, and a Business Profile check.
2. Deleted 97 unused or broken files from Vercel Blob, freeing about 352 MB.
3. Stopped image handling from using up Vercel's free limits:
   - Pages load the pre-made WebP sizes straight from the CDN.
   - No Vercel image optimizer and no `/api/media/file` server route on public pages.
   - Inline images in blog and portfolio text use the same path
     (`src/components/richTextConverters.tsx`).
4. Moved media to Cloudflare R2 (728 files, 489.8 MB, every copy checked) and switched the site
   to R2.
5. Fixed images that broke during the DNS switch. Some DNS servers were still using the old
   Vercel nameservers, and the fix was Vercel's `media` A record.
6. **Fixed an SEO problem with which domain was the main one.**
   - Before: the site was served at www, but every canonical tag and the sitemap pointed to
     `lumenza.ro`, which redirected.
   - Now: `lumenza.ro` serves the site and www redirects to it.
7. Changed sitemap images (284), structured-data images and videos, and OG images to point at
   `media.lumenza.ro` instead of the slow `/api/media/file` route.
8. Submitted the `lumenza.ro` sitemap to Google and Bing.

---

## 5. What is remaining (prioritised)

### A. Quick checks (do first)
- [ ] Search Console → Sitemaps: `https://lumenza.ro/sitemap.xml` should say **Success** with 68
      pages. Ask the owner, then remove the old www sitemap entry.
- [ ] Search Console → Pages: watch for "Page with redirect" and "Duplicate" issues caused by the
      www-to-lumenza.ro change, and request indexing of the homepage and the 9 service pages.
- [ ] Bing Webmaster Tools: confirm the sitemap was processed.
- [ ] Vercel → Usage: confirm Image Transformations, Image Cache Writes and Fast Origin Transfer
      have stopped growing.
- [ ] Small content bug: the English name of the product service shows as "Product  Marketing
      Photography", with two spaces where an "&" is probably missing. It shows in `/llms.txt`.
      Fix it in the CMS (ask first).

### B. Trust content (biggest conversion and SEO gap)
- [ ] **Portfolio: 0 projects published.** Publish 6–10 real shoots as projects. Each needs:
  - a story
  - the location, linked to the area page
  - the service, linked to the service page
  - 10–20 photos with good Romanian alt text.

  The owner supplies the photos; the agent drafts the text and the Payload fields.
- [ ] **Testimonials: 0.**
  - Collect real ones from past clients. Draft the request message for the owner to send.
  - Never invent reviews or testimonials.
  - `scripts/sample-testimonials.ts` is demo data only. Never publish it as real.

### C. Google Business Profile (most important for map and local results)
- [ ] Make sure the name, categories, all 9 services, the service area (Bucharest and the Ilfov
      towns), hours, phone, website `https://lumenza.ro` and description are complete and
      consistent with the site.
- [ ] Get reviews: draft a short request with the review link for the owner to send to every past
      client. Draft replies to new reviews for the owner to approve.
- [ ] Every week: add 5–10 new photos and publish one update post.

### D. Journal content (1–2 posts a week, Romanian first, English version second)
The existing 5 posts are:
- the product-photography checklist
- the company-video brief
- the best photoshoot spots in Bucharest
- birthday photographer prices
- photoshoot prices in Bucharest.

Next topics, checked against search demand first:
1. "Ședință foto de iarnă / Crăciun în București: locuri și idei". Seasonal; publish as soon as
   possible in December.
2. "Cât costă un fotograf de botez în București (2026)"
3. "Ce să porți la o ședință foto de familie"
4. "Ședință foto la Palatul Mogoșoaia" and "Ședință foto la Snagov": location guides that link to
   the area pages.
5. "Cât costă un fotograf la un eveniment corporate în București"
6. "Fotografie de produs pentru eMAG și Instagram"
7. "Ședință foto de maternitate în București"

Each post should have:
- one clear search intent
- a direct answer near the top
- real prices or ranges from the Pricing page
- a short FAQ, which feeds the FAQ structured data
- links to the right service and area pages, and a call to action
- original photos with alt text
- the author (team member).

### E. Links and citations (a few each month; no paid or spam links)
- [ ] Romanian business directories with the same name, phone and address everywhere: Cylex,
      Paginiaurii.ro, Firmo, Infoisinfo, Listafirme, plus Apple Business Connect and Bing Places.
- [ ] Venues, restaurants and hotels the studio has photographed: ask for a photo credit with a
      link.
- [ ] Pinterest business profile, with boards per service and every pin linking back to its page.
      Facebook and Instagram bios should link to `https://lumenza.ro`.

### F. Visibility in AI assistants (ChatGPT, Gemini, Claude, Perplexity)
AI answers lean on: being crawlable, consistent facts about the business across the web, mentions
on third-party sites (directories, reviews, Reddit, local blogs), and pages that are easy to quote.
- [ ] Keep `/llms.txt` accurate: services, prices, areas, contact. It is generated from the CMS.
- [ ] robots.txt and Cloudflare: allow AI and search crawlers.
  - Cloudflare "AI Crawl Control" currently allows them. Keep it that way.
  - Bot Fight Mode and Hotlink Protection are off. Keep them off: both can block Google Images and
    crawlers.
- [ ] Every service and area page should open with a short, factual paragraph answering "who,
      what, where, from how much", followed by an FAQ. AI tools quote these directly.
- [ ] Keep the business facts identical everywhere: name "Lumenza", phone, service area, prices
      and services. That means the site, the Business Profile, directories and social profiles.
- [ ] Every month, ask ChatGPT, Gemini, Perplexity and Claude questions like "fotograf ședință
      foto familie București", "best family photographer Bucharest" and "fotograf eveniment
      corporate București". Record whether Lumenza appears and which sources they cite, then go
      after those sources.
- [ ] Never: fake reviews, posts made to look like independent recommendations, hidden text, or
      spam on Reddit and forums.

### G. Measure weekly
- [ ] A short weekly report covering:
  - Search Console clicks, impressions and top searches
  - GA4 visitors from organic search and inquiries
  - Business Profile calls, direction requests and website clicks
  - which pages and searches improved, and what to do next week.

  `scripts/growth-report.ts` and the `analytics-analyst` and `growth-director` agents help with
  this.

### H. Housekeeping
- [ ] After 2026-12-17: remove the leftover records in Vercel DNS (wildcard, `media` A record).
      Ask the owner first.
- [ ] After about 2026-12-24, with the owner's OK: delete the old files in Vercel Blob, after
      `scripts/copy-media-to-r2.mjs --check` reports all OK.
- [ ] Enable two-factor sign-in on Vercel and Cloudflare. The owner does this.

---

## 6. Things that broke before: don't repeat them

- **Switching a hostname to new DNS:** add the record at the **old** DNS provider too, and wait
  for DNS servers to update, *before* pointing the live site at the new hostname. Internet
  providers' DNS servers can use the old nameservers for up to 24 hours. Here, Digi (RCS & RDS)
  kept the old answer for about 30 minutes, and images were broken for its users during that
  time.
- **Testing a domain from this computer:** the local DNS cache can still hold the old address.
  Test with `curl --resolve host:443:<ip>` or a public DNS server (`dig @1.1.1.1`) before
  concluding the site is broken.
- **Header-only requests:** Cloudflare reports `cf-cache-status: DYNAMIC` for HEAD requests. Use a
  real GET to check whether a file is cached.
- **The sitemap uses `https://lumenza.ro`.** `www` URLs redirect. Never submit www URLs.
- **Local env files:** the local `.env` has no Blob token or R2 settings, so local uploads go to
  disk. Don't run seed scripts against production without the owner.
