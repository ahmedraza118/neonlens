/**
 * Prints the open Growth tasks (Admin → Growth → Growth tasks), grouped by phase. Read-only.
 *   npm run growth:list
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const PHASES = { week: '1 · This week', next: '2 · Next 2 weeks', later: '3 · Later', habit: '↻ Every week' } as const
const OWNER = { owner: 'You', claude: 'Claude', both: 'Together' } as const

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'growth-tasks', limit: 1000, depth: 0, pagination: false, sort: 'order' })
const counted = docs.filter((t) => t.phase !== 'habit' && t.status !== 'skipped')
console.log(`Growth tasks: ${counted.filter((t) => t.status === 'done').length} of ${counted.length} done\n`)
for (const [phase, label] of Object.entries(PHASES)) {
  const open = docs.filter((t) => t.phase === phase && !['done', 'skipped'].includes(t.status))
  if (!open.length) continue
  console.log(label)
  for (const t of open) console.log(`  - [${t.status}] ${t.title} (${OWNER[t.owner]})${t.details ? `\n      ${t.details.split('\n')[0]}` : ''}`)
  console.log('')
}
process.exit(0)
