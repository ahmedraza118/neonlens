/**
 * Copies every public media file (originals + resized versions) from the live site's storage to
 * Cloudflare R2, keeping the same path (<prefix>/<_objectKey>/<filename>), then checks each copy.
 *
 * Usage: node --env-file=.env.r2.local scripts/copy-media-to-r2.mjs [--check]
 *   --check  only compare, copy nothing.
 * Safe to re-run: files already in R2 with the same size are skipped.
 */
import { HeadObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'

const SITE = process.env.SOURCE_SITE || 'https://www.lumenza.ro'
const SOURCE_BASE = process.env.SOURCE_MEDIA_BASE || 'https://ymnwea4igso4kbhp.public.blob.vercel-storage.com'
const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env
const checkOnly = process.argv.includes('--check')

if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET) {
  console.error('Missing R2_* settings. Run with: node --env-file=.env.r2.local scripts/copy-media-to-r2.mjs')
  process.exit(1)
}

const s3 = new S3Client({
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  region: 'auto',
  credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
  requestChecksumCalculation: 'WHEN_REQUIRED',
  responseChecksumValidation: 'WHEN_REQUIRED',
})

async function listFiles() {
  const res = await fetch(`${SITE}/api/media?pagination=false&depth=0`)
  if (!res.ok) throw new Error(`Media list failed: ${res.status}`)
  const { docs } = await res.json()
  const files = new Map()
  for (const d of docs) {
    const folder = [d.prefix, d._objectKey].filter(Boolean).join('/')
    const add = (filename, mimeType) => {
      if (!filename) return
      const key = `${folder ? `${folder}/` : ''}${filename}`
      files.set(key, { key, mimeType: mimeType || 'application/octet-stream' })
    }
    add(d.filename, d.mimeType)
    for (const size of Object.values(d.sizes || {})) add(size?.filename, size?.mimeType)
  }
  return { docs: docs.length, files: [...files.values()] }
}

const sourceUrl = (key) => `${SOURCE_BASE}/${key.split('/').map(encodeURIComponent).join('/')}`

async function r2Size(key) {
  try {
    return (await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET, Key: key }))).ContentLength
  } catch (e) {
    if (e?.$metadata?.httpStatusCode === 404) return null
    throw e
  }
}

async function handle(file) {
  const src = await fetch(sourceUrl(file.key))
  if (!src.ok) return { ...file, status: `source ${src.status}` }
  const size = Number(src.headers.get('content-length'))
  const existing = await r2Size(file.key)
  if (existing === size) {
    src.body?.cancel()
    return { ...file, status: 'ok', size }
  }
  if (checkOnly) {
    src.body?.cancel()
    return { ...file, status: existing == null ? 'missing' : `size ${existing} != ${size}` }
  }
  const body = Buffer.from(await src.arrayBuffer())
  await s3.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET,
      Key: file.key,
      Body: body,
      ContentType: src.headers.get('content-type') || file.mimeType,
      // File paths never change (a new upload gets a new folder), so browsers and the CDN can keep them.
      CacheControl: 'public, max-age=31536000, immutable',
    }),
  )
  const copied = await r2Size(file.key)
  return { ...file, status: copied === body.length ? 'copied' : `copy size ${copied} != ${body.length}`, size: body.length }
}

const { docs, files } = await listFiles()
console.log(`${docs} media items, ${files.length} files${checkOnly ? ' (check only)' : ''}`)
const queue = [...files]
const results = []
let done = 0
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const file = queue.shift()
      try {
        results.push(await handle(file))
      } catch (e) {
        results.push({ ...file, status: `error ${e?.name || ''} ${e?.message || e}` })
      }
      if (++done % 50 === 0) console.log(`  ${done}/${files.length}`)
    }
  }),
)
const counts = {}
for (const r of results) counts[r.status.split(' ')[0]] = (counts[r.status.split(' ')[0]] || 0) + 1
const bytes = results.reduce((n, r) => n + (r.size || 0), 0)
console.log('Result:', counts, `${(bytes / 1024 / 1024).toFixed(1)} MB`)
const problems = results.filter((r) => r.status !== 'ok' && r.status !== 'copied')
for (const p of problems.slice(0, 30)) console.log('  PROBLEM', p.status, p.key)
process.exit(problems.length ? 1 : 0)
