import type { CollectionConfig } from 'payload'

import { isAdmin } from '@/lib/access'
import { applyAction, CHANNELS, type Contact, CRAFTS, parseAction, STATUSES } from '@/lib/collaborations'

const day = { date: { pickerAppearance: 'dayOnly' as const, displayFormat: 'd MMM yyyy' } }

/**
 * Photographers, videographers and studios to work with. Admin only: it holds other people's
 * contact details. Day-to-day work happens on the board (Admin → Collaborations).
 */
export const Collaborators: CollectionConfig = {
  slug: 'collaborators',
  labels: { singular: 'Collaborator', plural: 'Collaborators' },
  admin: {
    // Not in the menu: this list mixes studios with individuals. The board keeps them apart.
    group: false,
    useAsTitle: 'name',
    defaultColumns: ['name', 'kind', 'status', 'craft', 'phone', 'email', 'followUpOn'],
    listSearchableFields: ['name', 'email', 'phone', 'area', 'notes'],
    description: 'The full record of each person or studio. To send messages and log replies, use the Collaborations board.',
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  defaultSort: 'name',
  endpoints: [
    {
      // Mark as sent, log a reply, add a note or change the status, in one saved step.
      path: '/:id/action',
      method: 'post',
      handler: async (req) => {
        if (!req.user) return Response.json({ error: 'Please log in again.' }, { status: 401 })
        const action = parseAction(await req.json?.().catch(() => null))
        if (!action) return Response.json({ error: 'Something is missing: check the text is not empty.' }, { status: 400 })
        const id = Number(req.routeParams?.id)
        const doc = await req.payload.findByID({ collection: 'collaborators', id, depth: 0, disableErrors: true, overrideAccess: false, req })
        if (!doc) return Response.json({ error: 'This contact no longer exists.' }, { status: 404 })
        const updated = await req.payload.update({ collection: 'collaborators', id, depth: 0, data: applyAction(doc as Contact, action), overrideAccess: false, req })
        return Response.json({ doc: updated })
      },
    },
  ],
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'kind',
      type: 'radio',
      required: true,
      defaultValue: 'freelancer',
      options: [
        { label: 'Independent photographer / videographer', value: 'freelancer' },
        { label: 'Studio', value: 'studio' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'craft', label: 'Does', type: 'select', required: true, defaultValue: 'both', options: [...CRAFTS] },
        { name: 'area', type: 'text', admin: { description: 'City or sector.' } },
        { name: 'studioType', type: 'text', admin: { condition: (data) => data?.kind === 'studio', description: 'Wedding, corporate video…' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', label: 'WhatsApp / phone', type: 'text', admin: { description: 'With 07… or +40…' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'website', type: 'text' },
        { name: 'social', label: 'Instagram / Facebook', type: 'text' },
        { name: 'profile', label: 'Profile on a directory', type: 'text' },
      ],
    },
    { name: 'why', label: 'Why they fit', type: 'textarea' },
    { name: 'priceRange', label: 'Their public prices', type: 'text', admin: { description: 'What they show clients, not a fee for working with you.' } },
    {
      type: 'collapsible',
      label: 'Message to send next',
      fields: [
        { name: 'emailSubject', type: 'text' },
        { name: 'emailBody', type: 'textarea' },
        { name: 'messageBody', label: 'WhatsApp / Instagram text', type: 'textarea' },
      ],
    },
    { name: 'notes', type: 'textarea' },
    {
      name: 'history',
      type: 'array',
      labels: { singular: 'Entry', plural: 'History' },
      admin: { initCollapsed: true, description: 'Everything sent and received. Filled in by the board.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'kind', type: 'select', required: true, options: [{ label: 'We sent', value: 'sent' }, { label: 'They replied', value: 'reply' }, { label: 'Note', value: 'note' }] },
            { name: 'channel', type: 'select', options: [...CHANNELS] },
            { name: 'date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMM yyyy HH:mm' } } },
          ],
        },
        { name: 'subject', type: 'text' },
        { name: 'text', type: 'textarea' },
      ],
    },
    { name: 'status', type: 'select', required: true, defaultValue: 'new', index: true, options: [...STATUSES], admin: { position: 'sidebar' } },
    {
      name: 'priority',
      type: 'select',
      required: true,
      defaultValue: 'b',
      options: [{ label: 'A · Contact first', value: 'a' }, { label: 'B · Then these', value: 'b' }],
      admin: { position: 'sidebar' },
    },
    { name: 'greeting', label: 'First name for messages', type: 'text', admin: { position: 'sidebar', description: 'Used in ready texts: "Salut, …!"' } },
    { name: 'language', type: 'select', required: true, defaultValue: 'ro', options: [{ label: 'Romanian', value: 'ro' }, { label: 'English', value: 'en' }], admin: { position: 'sidebar' } },
    { name: 'nextStep', type: 'text', admin: { position: 'sidebar' } },
    { name: 'followUpOn', type: 'date', admin: { position: 'sidebar', ...day } },
    { name: 'emailedAt', type: 'date', admin: { position: 'sidebar', readOnly: true, ...day } },
    { name: 'messagedAt', type: 'date', admin: { position: 'sidebar', readOnly: true, ...day } },
    { name: 'repliedAt', type: 'date', admin: { position: 'sidebar', readOnly: true, ...day } },
  ],
}
