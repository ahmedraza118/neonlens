'use client'

import { useDocumentInfo, useField } from '@payloadcms/ui'

/** Upload ids in a gallery value, whether stored as ids or as populated documents. */
const ids = (value: unknown): string =>
  JSON.stringify(
    (Array.isArray(value) ? value : []).map((v) => (v && typeof v === 'object' && 'id' in v ? String((v as { id: unknown }).id) : String(v))),
  )

/**
 * Shown under a gallery field while that gallery has unsaved changes.
 *
 * After a (bulk) upload Payload says "Successfully saved N files", which only means the photos are
 * in the Media library. They are linked to this page, and appear on the website, only once the
 * page itself is saved, which is easy to miss (photos were "uploaded" but never shown live).
 */
export function UnsavedPhotosNotice() {
  // Inside a field's afterInput, useField reads that field (its path comes from the field context).
  const { value, initialValue } = useField<unknown>()
  const { docConfig } = useDocumentInfo()
  if (ids(value) === ids(initialValue)) return null
  const hasDrafts = Boolean(docConfig && 'versions' in docConfig && typeof docConfig.versions === 'object' && docConfig.versions?.drafts)
  return (
    <div
      role="status"
      style={{
        marginTop: 10,
        padding: '10px 14px',
        borderRadius: 6,
        border: '1px solid var(--theme-warning-500, #d97706)',
        background: 'var(--theme-warning-100, #fef3c7)',
        color: 'var(--theme-warning-800, #78350f)',
        fontSize: 13,
        lineHeight: 1.45,
      }}
    >
      <strong>Gallery not saved yet.</strong>{' '}
      {hasDrafts
        ? 'Your gallery changes are not on the website until you click "Publish changes" at the top of the page.'
        : 'Your gallery changes are not on the website until you click "Save" at the top of the page.'}
    </div>
  )
}
