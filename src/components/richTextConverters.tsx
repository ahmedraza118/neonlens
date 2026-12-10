import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'

import { mediaFileUrl } from '@/lib/media-url'
import type { Media as MediaDoc } from '@/payload-types'

import { Media } from './Media'

/**
 * Rich text (blog posts, portfolio write-ups) with photos rendered like the rest of the site: the
 * stored WebP versions from the Blob CDN instead of the full-size original through /api/media/file.
 */
export const richTextConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => {
    const { value, fields } = node as { value: MediaDoc | number; fields?: { alt?: string } }
    if (!value || typeof value !== 'object') return null
    if (!value.mimeType?.startsWith('image/')) {
      return (
        <a href={mediaFileUrl(value)} rel="noopener noreferrer">
          {value.filename}
        </a>
      )
    }
    return <Media media={value} alt={fields?.alt || value.alt || ''} sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full rounded-xl" />
  },
})
