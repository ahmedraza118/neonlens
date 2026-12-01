'use client'

import { useDocumentInfo, useFormModified } from '@payloadcms/ui'

/**
 * Shown under gallery fields while the page has unsaved changes.
 *
 * After a (bulk) upload Payload says "Successfully saved N files", which only means the photos are
 * in the Media library. They are linked to this page, and appear on the website, only once the
 * page itself is saved, which is easy to miss (photos were "uploaded" but never shown live).
 */
export function UnsavedPhotosNotice() {
  const modified = useFormModified()
  const { docConfig } = useDocumentInfo()
  if (!modified) return null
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
      <strong>Not on the website yet.</strong>{' '}
      {hasDrafts
        ? 'The photos are uploaded, but this page is not saved. Click "Publish changes" at the top of the page to show them on the website.'
        : 'The photos are uploaded, but this page is not saved. Click "Save" at the top of the page to show them on the website.'}
    </div>
  )
}
