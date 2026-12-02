/** Read-only dump of all CMS content (both languages) to a JSON file, for a content audit. */
import config from '@payload-config'
import fs from 'fs/promises'
import { getPayload } from 'payload'

const payload = await getPayload({ config })
const out: Record<string, unknown> = {}
for (const locale of ['ro', 'en'] as const) {
  const L: Record<string, unknown> = {}
  for (const collection of ['services', 'locations', 'projects', 'posts', 'team', 'testimonials', 'media'] as const) {
    L[collection] = (await payload.find({ collection, locale, limit: 500, depth: 0, draft: false, pagination: false })).docs
  }
  for (const slug of ['site-settings', 'homepage', 'pricing'] as const) {
    L[slug] = await payload.findGlobal({ slug: slug as never, locale, depth: 0 }).catch((e) => String(e))
  }
  out[locale] = L
}
await fs.writeFile(process.argv[2] ?? 'inventory.json', JSON.stringify(out, null, 1))
console.log('done')
process.exit(0)
