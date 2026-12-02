/**
 * Copies the live Turso database into a local SQLite file, for testing with real content without
 * touching the live site: `npm run db:copy-live` → ./neonlens-live-copy.db (overwritten each time).
 * Read-only on Turso. Run the site on the copy with `npm run dev:copy`.
 */
import { createClient } from '@libsql/client'
import fs from 'fs'
import path from 'path'

for (const line of fs.readFileSync('.env', 'utf8').split('\n')) {
  const m = line.match(/^([A-Z_]+)=(.*)$/)
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
}
const url = process.env.DATABASE_URL
if (!url || url.startsWith('file:')) throw new Error('DATABASE_URL in .env must point to Turso (libsql://…)')

// Build into a temp file, then swap it in. SQLite keeps side files (-wal, -shm, -journal) next to the
// database; a leftover one from a stopped or still-running dev server breaks a fresh file
// ("disk I/O error"), so those are cleared too. Stop `npm run dev:copy` before running this.
const target = path.resolve('neonlens-live-copy.db')
const temp = `${target}.tmp`
const sidecars = (file) => [file, `${file}-wal`, `${file}-shm`, `${file}-journal`]
for (const f of sidecars(temp)) fs.rmSync(f, { force: true })
const remote = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN })
const local = createClient({ url: `file:${temp}` })

const schema = await remote.execute("SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_litestream%' ORDER BY type = 'table' DESC")
await local.execute('PRAGMA foreign_keys = OFF')
const tables = []
for (const row of schema.rows) {
  await local.execute(String(row.sql))
  if (row.type === 'table') tables.push(String(row.name))
}
let total = 0
for (const table of tables) {
  const rows = await remote.execute(`SELECT * FROM "${table}"`)
  if (rows.rows.length === 0) continue
  const cols = rows.columns.map((c) => `"${c}"`).join(', ')
  const marks = rows.columns.map(() => '?').join(', ')
  await local.batch(
    rows.rows.map((r) => ({ sql: `INSERT INTO "${table}" (${cols}) VALUES (${marks})`, args: rows.columns.map((c) => r[c]) })),
    'write',
  )
  total += rows.rows.length
}
local.close()
remote.close()
for (const f of sidecars(target)) fs.rmSync(f, { force: true })
fs.renameSync(temp, target)
console.log(`Copied ${tables.length} tables, ${total} rows → ${target}`)
