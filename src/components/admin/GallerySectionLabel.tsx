'use client'

import { useRowLabel } from '@payloadcms/ui'

/** Shows each gallery section's title (and photo count) on its collapsed row in the admin. */
export function GallerySectionLabel() {
  const { data, rowNumber } = useRowLabel<{ title?: string; photos?: unknown[] }>()
  const count = Array.isArray(data?.photos) ? data.photos.length : 0
  const title = data?.title?.trim() || `Section ${String((rowNumber ?? 0) + 1).padStart(2, '0')}`
  return (
    <span>
      {title}
      <span style={{ opacity: 0.6, marginLeft: 8 }}>
        · {count} {count === 1 ? 'photo' : 'photos'}
      </span>
    </span>
  )
}
