import type { ImageProps } from 'next/image'

import { imageVariants, mediaFileUrl } from '@/lib/media-url'
import type { Media as MediaDoc } from '@/payload-types'

import { MediaImage } from './MediaImage'

type Props = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height' | 'placeholder' | 'blurDataURL'> & {
  media: MediaDoc | number | null | undefined
  alt?: string
}

export const isVideo = (media: MediaDoc | null | undefined) => Boolean(media?.mimeType?.startsWith('video/'))

/**
 * Renders a CMS upload.
 *
 * Images: a responsive srcset over the 480 / 960 / 1920 px WebP versions Payload made on upload,
 * served from the Blob CDN, with lazy-loading and a blur-up placeholder. Pass `fill` + `sizes` for
 * fluid layouts and `priority` for the LCP image above the fold. (`quality` is accepted for
 * compatibility but has no effect: the stored versions are already compressed.)
 *
 * Videos: a muted, looping, inline <video> (for showreels/backgrounds), using the poster image.
 * For films with sound, use <VideoPlayer> instead.
 */
export function Media({ media, alt, fill, sizes, quality: _quality, ...rest }: Props) {
  if (!media || typeof media !== 'object' || !media.url) return null

  if (isVideo(media)) {
    const poster = typeof media.poster === 'object' && media.poster ? mediaFileUrl(media.poster, media.poster.sizes?.large?.filename, media.poster.sizes?.large?.url) : undefined
    return (
      <video
        src={mediaFileUrl(media)}
        poster={poster}
        aria-label={alt ?? media.alt}
        className={rest.className}
        style={{ ...(fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%' } : {}), objectFit: 'cover' }}
        autoPlay
        muted
        loop
        playsInline
        preload={rest.priority ? 'auto' : 'metadata'}
      />
    )
  }

  const common = {
    variants: imageVariants(media),
    alt: alt ?? media.alt,
    placeholder: media.blurDataURL ? ('blur' as const) : ('empty' as const),
    blurDataURL: media.blurDataURL ?? undefined,
    sizes: sizes ?? (fill ? '100vw' : undefined),
    ...rest,
    // Merge (not replace) so a caller's style keeps the focal point set in the CMS.
    style: { ...(media.focalX != null && media.focalY != null ? { objectPosition: `${media.focalX}% ${media.focalY}%` } : {}), ...rest.style },
  }
  if (fill) return <MediaImage {...common} fill />
  return <MediaImage {...common} width={media.width ?? 1600} height={media.height ?? 1067} />
}
