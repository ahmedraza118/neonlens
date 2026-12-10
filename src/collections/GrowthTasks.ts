import type { CollectionConfig } from 'payload'

import { isAdmin } from '@/lib/access'

/**
 * Growth tasks: the studio's to-do pipeline for SEO, reviews, photos, listings and content.
 * Admin only. Tick a task off by setting its status to Done; the Growth dashboard shows progress.
 */
export const GrowthTasks: CollectionConfig = {
  slug: 'growth-tasks',
  labels: { singular: 'Growth task', plural: 'Growth tasks' },
  admin: {
    group: 'Growth',
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'phase', 'owner', 'area', 'due'],
    listSearchableFields: ['title', 'details', 'notes'],
    description: 'Everything left to grow Lumenza. Set Status to Done when a task is finished; add what happened in Notes.',
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  defaultSort: 'order',
  hooks: {
    // Records when a task was finished (and clears it if the task is reopened).
    beforeChange: [
      ({ data, originalDoc }) => {
        if (data.status === 'done' && originalDoc?.status !== 'done' && !data.doneAt) data.doneAt = new Date().toISOString()
        if (data.status && data.status !== 'done') data.doneAt = null
        return data
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'todo',
      admin: { position: 'sidebar' },
      options: [
        { label: 'To do', value: 'todo' },
        { label: 'In progress', value: 'doing' },
        { label: 'Waiting (on Google, Bing, a platform…)', value: 'waiting' },
        { label: 'Done', value: 'done' },
        { label: 'Skipped', value: 'skipped' },
      ],
    },
    {
      name: 'phase',
      type: 'select',
      required: true,
      defaultValue: 'week',
      admin: { position: 'sidebar' },
      options: [
        { label: '1 · This week', value: 'week' },
        { label: '2 · Next 2 weeks', value: 'next' },
        { label: '3 · Later', value: 'later' },
        { label: '↻ Every week (habit)', value: 'habit' },
      ],
    },
    {
      name: 'owner',
      type: 'select',
      required: true,
      defaultValue: 'owner',
      admin: { position: 'sidebar', description: 'Who does it. "Claude" tasks: ask Claude Code to do them.' },
      options: [
        { label: 'You (studio)', value: 'owner' },
        { label: 'Claude', value: 'claude' },
        { label: 'Together', value: 'both' },
      ],
    },
    {
      name: 'area',
      type: 'select',
      required: true,
      defaultValue: 'website',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Reviews', value: 'reviews' },
        { label: 'Photos & portfolio', value: 'photos' },
        { label: 'Google profile', value: 'google' },
        { label: 'Search Console / Bing', value: 'indexing' },
        { label: 'Website & content', value: 'website' },
        { label: 'Tourist platforms', value: 'platforms' },
        { label: 'Directories & social', value: 'directories' },
        { label: 'Business facts', value: 'facts' },
      ],
    },
    { name: 'due', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } } },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar', description: 'Lower numbers come first in the list.' } },
    { name: 'details', type: 'textarea', admin: { description: 'What to do and how.' } },
    { name: 'link', type: 'text', admin: { description: 'Where to do it (a page, account or tool).' } },
    { name: 'notes', type: 'textarea', admin: { description: 'Progress, results, what is left.' } },
    { name: 'doneAt', type: 'date', admin: { position: 'sidebar', readOnly: true, description: 'Set automatically when Status becomes Done.' } },
  ],
}
