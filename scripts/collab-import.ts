/**
 * Adds the contacts in outreach/collaborators.json (private, ignored by git) to Admin → Collaborations.
 * Anyone already there is left exactly as they are, so it is safe to run again.
 *
 *   DRY=1 npm run collab:import   shows what would be added
 *   npm run collab:import         adds them (the local .env points at the live database)
 */
import config from '@payload-config'
import fs from 'fs'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'

const contacts = JSON.parse(fs.readFileSync('outreach/collaborators.json', 'utf8')) as Array<RequiredDataFromCollectionSlug<'collaborators'>>
const dry = process.env.DRY === '1'
const payload = await getPayload({ config })
const existing = await payload.find({ collection: 'collaborators', limit: 5000, depth: 0, pagination: false })
const key = (c: { kind: string; name: string }) => `${c.kind}:${c.name}`
const have = new Set(existing.docs.map(key))
let added = 0

for (const contact of contacts) {
  if (have.has(key(contact))) continue
  console.log(`${dry ? '[dry] would add' : '+ added'}: ${contact.name} (${contact.status})`)
  if (!dry) await payload.create({ collection: 'collaborators', data: contact })
  added++
}
console.log(`${dry ? 'DRY run: would add' : 'Added'} ${added}, already there ${contacts.length - added}.`)
process.exit(0)
