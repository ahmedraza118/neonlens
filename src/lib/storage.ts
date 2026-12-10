import { s3Storage } from '@payloadcms/storage-s3'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import type { Plugin } from 'payload'

/**
 * Where uploads are stored. Cloudflare R2 when its settings are present (free storage up to 10 GB,
 * no download fees), otherwise Vercel Blob, otherwise local disk (no token, local development).
 *
 * Both keep files at `<prefix>/<_objectKey>/<filename>`, so moving between them is a plain copy.
 *
 * R2 uses two buckets: public site media in R2_BUCKET (served from NEXT_PUBLIC_MEDIA_BASE_URL,
 * e.g. https://media.lumenza.ro) and private client galleries in R2_PRIVATE_BUCKET, which has
 * no public access and is only read through Payload's access-checked /api/client-media route.
 */
const r2 = {
  accountId: process.env.R2_ACCOUNT_ID,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  bucket: process.env.R2_BUCKET,
  privateBucket: process.env.R2_PRIVATE_BUCKET,
}

export const storageBackend: 'r2' | 'blob' | 'local' =
  r2.accountId && r2.accessKeyId && r2.secretAccessKey && r2.bucket && r2.privateBucket
    ? 'r2'
    : process.env.BLOB_READ_WRITE_TOKEN
      ? 'blob'
      : 'local'

function r2Plugins(): Plugin[] {
  const config = {
    endpoint: `https://${r2.accountId}.r2.cloudflarestorage.com`,
    region: 'auto',
    credentials: { accessKeyId: r2.accessKeyId!, secretAccessKey: r2.secretAccessKey! },
    // R2 accepts the SDK's default checksums, but browser uploads use pre-signed URLs, where an
    // extra signed checksum header the browser never sends would make R2 reject the upload.
    requestChecksumCalculation: 'WHEN_REQUIRED' as const,
    responseChecksumValidation: 'WHEN_REQUIRED' as const,
  }
  return [
    s3Storage({
      bucket: r2.bucket!,
      collections: { media: true },
      config,
      // Browser → R2 directly: Vercel functions reject request bodies over 4.5 MB.
      clientUploads: true,
      alwaysInsertFields: true,
    }),
    s3Storage({
      bucket: r2.privateBucket!,
      collections: { 'client-media': { prefix: 'private' } },
      config,
      clientUploads: true,
      alwaysInsertFields: true,
    }),
  ]
}

function blobPlugin(): Plugin {
  return vercelBlobStorage({
    enabled: storageBackend === 'blob',
    token: process.env.BLOB_READ_WRITE_TOKEN,
    collections: {
      media: true,
      'client-media': { prefix: 'private' },
    },
    // No random suffix: Blob would rename stored files, but Payload keeps the original names for
    // the resized versions, so those URLs would 404. Payload already makes filenames unique.
    addRandomSuffix: false,
    // Vercel functions reject request bodies over 4.5 MB. With client uploads the admin sends
    // the file directly from the browser to Blob storage, so high-res photos and videos work.
    clientUploads: true,
    // Keep the storage columns in the schema even locally (no token), so the database
    // migrations match production. With R2 active, the R2 plugins add the same columns.
    alwaysInsertFields: storageBackend !== 'r2',
  })
}

/**
 * Switched-off R2 plugin, used when R2 is not configured (local development). It adds no fields,
 * but registers R2's admin upload component, so the generated admin import map
 * (src/app/(payload)/admin/importMap.js) is the same on every machine. Without it, running the
 * dev server locally drops that component from the map, and committing that blanks the live admin.
 */
function r2PluginDisabled(): Plugin {
  return s3Storage({
    enabled: false,
    bucket: '',
    config: {},
    collections: { media: true, 'client-media': { prefix: 'private' } },
    clientUploads: true,
  })
}

// Every plugin is always registered (unused ones switched off) so the admin import map never
// depends on which storage settings this machine has.
export const storagePlugins = (): Plugin[] =>
  storageBackend === 'r2' ? [...r2Plugins(), blobPlugin()] : [r2PluginDisabled(), blobPlugin()]
