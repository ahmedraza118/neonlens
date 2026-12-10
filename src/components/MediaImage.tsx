'use client'

import Image, { type ImageProps } from 'next/image'

import { type ImageVariant, pickVariant } from '@/lib/media-url'

type Props = Omit<ImageProps, 'src' | 'loader' | 'quality'> & { variants: ImageVariant[] }

/**
 * next/image over the resized versions Payload already stored, served straight from the Blob CDN.
 * The loader maps each srcset width to the nearest stored version, so the browser still gets a
 * responsive image, but Vercel's Image Optimization (and its free-plan quota) is never used.
 */
export function MediaImage({ variants, alt, ...props }: Props) {
  if (!variants.length) return null
  return <Image {...props} alt={alt} src={variants[variants.length - 1].url} loader={({ width }) => pickVariant(variants, width)} />
}
