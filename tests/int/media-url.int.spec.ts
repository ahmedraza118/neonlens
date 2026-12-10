import { afterEach, describe, expect, it, vi } from 'vitest'

import type { Media } from '@/payload-types'

const BASE = 'https://store123.public.blob.vercel-storage.com'

const photo = {
  id: 1,
  alt: 'Couple at Snagov',
  url: '/api/media/file/couple.jpg',
  filename: 'couple.jpg',
  prefix: '',
  _objectKey: '00e0df5c-f0c2-4c25-8628-19154740b44a',
  width: 4000,
  height: 2667,
  sizes: {
    large: { url: '/api/media/file/couple-1920x1280.webp', filename: 'couple-1920x1280.webp', width: 1920, height: 1280 },
    thumb: { url: '/api/media/file/couple-480x320.webp', filename: 'couple-480x320.webp', width: 480, height: 320 },
    card: { url: '/api/media/file/couple-960x640.webp', filename: 'couple-960x640.webp', width: 960, height: 640 },
    og: { url: '/api/media/file/couple-1200x630.jpg', filename: 'couple-1200x630.jpg', width: 1200, height: 630 },
  },
} as unknown as Media

const load = async (base: string) => {
  vi.resetModules()
  vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', base)
  return import('@/lib/media-url')
}

afterEach(() => vi.unstubAllEnvs())

describe('media-url', () => {
  it('builds direct Blob CDN URLs inside the object key folder', async () => {
    const { mediaFileUrl } = await load(BASE)
    expect(mediaFileUrl(photo)).toBe(`${BASE}/00e0df5c-f0c2-4c25-8628-19154740b44a/couple.jpg`)
    expect(mediaFileUrl(photo, 'couple-960x640.webp')).toBe(`${BASE}/00e0df5c-f0c2-4c25-8628-19154740b44a/couple-960x640.webp`)
  })

  it('encodes spaces and works for files stored at the root', async () => {
    const { mediaFileUrl } = await load(BASE)
    expect(mediaFileUrl({ ...photo, _objectKey: null, filename: 'WhatsApp Image 1.jpeg' })).toBe(`${BASE}/WhatsApp%20Image%201.jpeg`)
  })

  it('falls back to the Payload route without a Blob store', async () => {
    const { mediaFileUrl } = await load('')
    expect(mediaFileUrl(photo)).toBe('/api/media/file/couple.jpg')
    expect(mediaFileUrl(photo, 'couple-960x640.webp', '/api/media/file/couple-960x640.webp')).toBe('/api/media/file/couple-960x640.webp')
  })

  it('offers only the same-shape resized versions, narrowest first, and picks the nearest', async () => {
    const { imageVariants, pickVariant } = await load(BASE)
    const variants = imageVariants(photo)
    expect(variants.map((v) => v.width)).toEqual([480, 960, 1920])
    expect(pickVariant(variants, 640)).toMatch(/couple-960x640\.webp$/)
    expect(pickVariant(variants, 3840)).toMatch(/couple-1920x1280\.webp$/)
    expect(pickVariant(variants, 100)).toMatch(/couple-480x320\.webp$/)
  })

  it('uses the original when no resized version exists', async () => {
    const { imageVariants } = await load(BASE)
    expect(imageVariants({ ...photo, sizes: {}, width: 300 })).toEqual([{ url: `${BASE}/00e0df5c-f0c2-4c25-8628-19154740b44a/couple.jpg`, width: 300 }])
  })

  it('gives search engines absolute URLs: the CDN when set, else the site route', async () => {
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://lumenza.ro')
    const cdn = await load('https://media.lumenza.ro')
    expect(cdn.absoluteMediaUrl(photo, 'couple-1200x630.jpg')).toBe('https://media.lumenza.ro/00e0df5c-f0c2-4c25-8628-19154740b44a/couple-1200x630.jpg')
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://lumenza.ro')
    const none = await load('')
    expect(none.absoluteMediaUrl(photo)).toBe('https://lumenza.ro/api/media/file/couple.jpg')
  })
})
