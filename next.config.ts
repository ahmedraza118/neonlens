import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  // HTTPS only, for two years (browsers remember it; also required for the HSTS preload list).
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
]

/**
 * Only our own Vercel Blob store may be optimized by /_next/image (a wildcard would let anyone use
 * our image optimizer, and our bill, for their blobs). The store id is part of the Blob token:
 * vercel_blob_rw_<storeId>_<secret>.
 */
const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.match(/^vercel_blob_rw_([a-z0-9]+)_/i)?.[1]?.toLowerCase()
const blobHostname = blobStoreId ? `${blobStoreId}.public.blob.vercel-storage.com` : null

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Public media is served straight from storage's CDN (src/lib/media-url.ts): the R2 custom
  // domain when set, else the Blob store's public hostname (never the token). Empty without
  // either: /api/media/file is used.
  env: { NEXT_PUBLIC_MEDIA_BASE_URL: process.env.NEXT_PUBLIC_MEDIA_BASE_URL || (blobHostname ? `https://${blobHostname}` : '') },
  // Dev server only: allow opening it through a tunnel (ngrok / Cloudflare) or from other devices
  // on your Wi-Fi, e.g. to let someone test it. Has no effect on production builds.
  allowedDevOrigins: ['*.ngrok-free.app', '*.ngrok-free.dev', '*.ngrok.app', '*.ngrok.io', '*.trycloudflare.com', '192.168.*.*'],
  images: {
    formats: ['image/avif', 'image/webp'],
    // 75 for small cards and carousel slides, 80 for heroes, portraits and galleries, 85 by
    // default, 90 for a few full-width photos. A value missing here is silently rounded to the nearest.
    qualities: [75, 80, 85, 90],
    // Up to 4K so photos stay razor-sharp on large high-DPI (Retina / 4K) screens.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560, 3840],
    // Full-resolution camera originals can be large; allow optimizing sources up to 100 MB.
    maximumResponseBody: 100_000_000,
    minimumCacheTTL: 60 * 60 * 24 * 30,
    localPatterns: [{ pathname: '/api/media/file/**' }],
    remotePatterns: blobHostname ? [{ protocol: 'https', hostname: blobHostname }] : [],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  // Services renamed in Dec 2026 (weddings dropped, English slugs made keyword-first). Permanent
  // redirects keep old links, bookmarks and any indexed URLs working, including the area pages.
  async redirects() {
    const moved: Array<[string, string]> = [
      ['/servicii/fotograf-nunta', '/servicii/sedinta-foto-familie-portret'],
      ['/servicii/videograf-nunta', '/servicii/fotografie-restaurante-hoteluri'],
      ['/en/services/wedding-photography', '/en/services/family-portrait-photography'],
      ['/en/services/wedding-videography', '/en/services/restaurant-hotel-photography'],
      ['/en/services/travel-city-photography', '/en/services/bucharest-photoshoot'],
      ['/en/services/events-celebrations', '/en/services/birthday-party-photographer'],
      ['/en/services/arts-culture-community-photography', '/en/services/arts-culture-event-photography'],
      // The three wedding posts, rewritten for the new services.
      ['/blog/cat-costa-fotograf-nunta-bucuresti', '/blog/cat-costa-sedinta-foto-bucuresti'],
      ['/blog/cat-costa-videograf-nunta-bucuresti', '/blog/cat-costa-fotograf-aniversare-petrecere-bucuresti'],
      ['/blog/locatii-nunta-ilfov-locuri-poze-bucuresti', '/blog/locuri-sedinta-foto-bucuresti-ilfov'],
      ['/en/blog/wedding-photographer-cost-bucharest', '/en/blog/photoshoot-cost-bucharest'],
      ['/en/blog/wedding-videographer-cost-bucharest', '/en/blog/birthday-party-photographer-cost-bucharest'],
      ['/en/blog/wedding-venues-photo-spots-ilfov', '/en/blog/best-photoshoot-locations-bucharest-ilfov'],
    ]
    return moved.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `${from}/:area`, destination: `${to}/:area`, permanent: true },
    ])
  },
  // Browsers and some crawlers ask for /favicon.ico even when the page names an SVG icon.
  async rewrites() {
    return [{ source: '/favicon.ico', destination: '/icon.svg' }]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: { root: path.resolve(dirname) },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
