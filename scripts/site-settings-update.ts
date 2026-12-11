/**
 * Owner updates to Site settings (2026-12-12):
 *  - Social profiles → footer, /links and Google's structured data (sameAs), tying the accounts to the business.
 *  - About photo → replaces the plain beige seed placeholder with the real photo of Mani (media 22).
 *
 *   DRY=1 npm run settings:update   → shows what would change, writes nothing
 *   npm run settings:update         → applies (the local .env points at the LIVE database)
 */
import { getPayload } from 'payload'

import config from '@payload-config'

const DRY = process.env.DRY === '1'

const SOCIAL = {
  instagram: 'https://www.instagram.com/lumenza.ro/',
  tiktok: 'https://www.tiktok.com/@lumenza.ro',
  youtube: 'https://www.youtube.com/@lumenzaframes',
}
const ABOUT_IMAGE_ID = 22
const PLACEHOLDER = /^placeholder-/

const payload = await getPayload({ config })
const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
const current = (settings.social ?? {}) as Record<string, string | null | undefined>
const data: Record<string, unknown> = {}

const social: Record<string, string> = {}
for (const [key, url] of Object.entries(SOCIAL)) {
  if (current[key] === url) continue
  social[key] = url
  console.log(`  social.${key}: ${current[key] || '(empty)'} → ${url}`)
}
if (Object.keys(social).length) data.social = { ...current, ...social }

const about = settings.about?.image
const aboutFile = typeof about === 'object' && about ? about.filename ?? '' : ''
if (!about || PLACEHOLDER.test(aboutFile)) {
  const photo = await payload.findByID({ collection: 'media', id: ABOUT_IMAGE_ID, depth: 0 })
  console.log(`  about.image: ${aboutFile || '(empty)'} → ${photo.filename}`)
  data.about = { ...settings.about, image: ABOUT_IMAGE_ID }
} else if ((typeof about === 'object' ? about.id : about) !== ABOUT_IMAGE_ID) {
  console.log(`  skip about.image: already a real photo (${aboutFile})`)
}

if (!Object.keys(data).length) console.log('Nothing to change.')
else if (DRY) console.log('Dry run, nothing written.')
else {
  await payload.updateGlobal({ slug: 'site-settings', data, depth: 0 })
  console.log('Saved.')
}
process.exit(0)
