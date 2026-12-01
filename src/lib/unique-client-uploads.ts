import { randomBytes } from 'crypto'
import path from 'path'
import type { Config, Endpoint, PayloadRequest } from 'payload'

/** Path of the endpoint @payloadcms/storage-vercel-blob adds for direct browser → Blob uploads. */
const CLIENT_UPLOAD_ROUTE = '/vercel-blob-client-upload-route'

/** True for an upload the browser sent straight to Blob storage (the server only gets a reference). */
export const isClientUpload = (req: Pick<PayloadRequest, 'file'>): boolean =>
  Boolean(req.file && typeof req.file === 'object' && 'clientUploadContext' in req.file && req.file.clientUploadContext)

/** Payload-style safe file name: no folders, no characters that break URLs. */
function sanitize(filename: string): { base: string; ext: string } {
  const name = path.basename(filename).replace(/[^\w.\- ]+/g, '').trim() || 'upload'
  const ext = path.extname(name).toLowerCase()
  return { base: path.basename(name, path.extname(name)).replace(/\s+/g, '-').slice(0, 80) || 'upload', ext }
}

async function filenameTaken(req: PayloadRequest, collection: string, filename: string): Promise<boolean> {
  const { totalDocs } = await req.payload.count({ collection: collection as 'media', where: { filename: { equals: filename } }, overrideAccess: true, req })
  return totalDocs > 0
}

/**
 * Gives every direct browser upload a file name no other document uses, before the browser stores it.
 *
 * Why: when the name already belongs to a document, the Vercel Blob plugin lets the browser
 * overwrite that document's file in place, but Payload then saves the NEW document under a
 * de-duplicated name ("photo-1.jpg"). The new record points at a file that was never stored (a 404
 * on the website) and the old record's photo has been replaced. Re-uploading a photo with the same
 * name triggered it. With a unique name, both always agree.
 *
 * Private client photos also get a random suffix here (the browser cannot rename them later), so
 * their storage URLs stay unguessable.
 */
export const uniqueClientUploads =
  (opts: { privateCollections?: string[] } = {}) =>
  (config: Config): Config => {
    const endpoints = (config.endpoints ?? []) as Endpoint[]
    for (const endpoint of endpoints) {
      if (!endpoint.path?.startsWith(CLIENT_UPLOAD_ROUTE) || endpoint.method !== 'post') continue
      const original = endpoint.handler
      endpoint.handler = async (req) => {
        if (req.searchParams.get('issue-client-upload') !== '1' || !req.json) return original(req)
        const body = (await req.json()) as { collectionSlug?: unknown; filename?: unknown } & Record<string, unknown>
        if (typeof body.collectionSlug === 'string' && typeof body.filename === 'string' && body.collectionSlug in req.payload.collections) {
          const { base, ext } = sanitize(body.filename)
          let filename: string
          if (opts.privateCollections?.includes(body.collectionSlug)) {
            filename = `${base.slice(0, 60)}-${randomBytes(12).toString('hex')}${ext}`
          } else {
            filename = `${base}${ext}`
            for (let n = 1; await filenameTaken(req, body.collectionSlug, filename); n++) filename = `${base}-${n}${ext}`
          }
          body.filename = filename
        }
        // The plugin's handler reads the body itself: hand it the (possibly renamed) one.
        req.json = async () => body
        return original(req)
      }
    }
    return config
  }
