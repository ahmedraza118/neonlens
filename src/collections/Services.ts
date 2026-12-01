import type { CollectionConfig } from 'payload'

import { faqsField } from '@/fields/faqs'
import { seoField } from '@/fields/seo'
import { slugField } from '@/fields/slug'
import { videoField } from '@/fields/video'
import { revalidateHooks } from '@/hooks/revalidate'
import { anyone, isAdmin } from '@/lib/access'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'startingPrice', 'order'],
    description: 'Each service gets its own page plus one page per location (e.g. /servicii/fotograf-nunta/snagov).',
  },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  defaultSort: 'order',
  hooks: revalidateHooks,
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, admin: { description: 'e.g. "Wedding Photography"' } },
    slugField(),
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'photo',
      options: [
        { label: 'Photography', value: 'photo' },
        { label: 'Videography', value: 'video' },
        { label: 'Photo + Video', value: 'hybrid' },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    { name: 'tagline', type: 'text', required: true, localized: true },
    { name: 'excerpt', type: 'textarea', required: true, localized: true, admin: { description: 'Short summary for cards.' } },
    { name: 'heroImage', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'gallerySections',
      type: 'array',
      label: 'Gallery sections',
      labels: { singular: 'Gallery section', plural: 'Gallery sections' },
      admin: {
        description:
          'Group the photos of this service under titles, e.g. "Ședință foto de cuplu", "Ceremonia religioasă", "Petrecerea". Each section is shown with its title on the service page and in the Portfolio. Add as many as you like and drag to reorder. After uploading, click Save at the top of the page.',
        components: { RowLabel: '@/components/admin/GallerySectionLabel#GallerySectionLabel' },
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          localized: true,
          admin: { description: 'Section title shown above the photos, e.g. "Ședință foto de cuplu" (switch the editor to English for the English title).' },
        },
        { name: 'description', type: 'textarea', localized: true, admin: { description: 'Optional: one or two sentences under the title.' } },
        {
          name: 'photos',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
          required: true,
          admin: {
            description: 'Photos and short videos for this section. Give each one a title and caption in its upload form: they appear when visitors hover over the photo.',
            components: { afterInput: ['@/components/admin/UnsavedPhotosNotice#UnsavedPhotosNotice'] },
          },
        },
      ],
    },
    {
      name: 'gallery',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: 'Other photos (no section)',
      admin: {
        description:
          'Photos that do not belong to a section above. They are shown after the sections. To give them a title, create a gallery section and move them there.',
        components: { afterInput: ['@/components/admin/UnsavedPhotosNotice#UnsavedPhotosNotice'] },
      },
    },
    {
      name: 'intro',
      type: 'textarea',
      required: true,
      localized: true,
      admin: { description: 'Opening paragraphs. Separate paragraphs with a blank line.' },
    },
    {
      name: 'highlights',
      type: 'array',
      admin: { description: 'What is included / why choose us.' },
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'process',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'description', type: 'textarea', required: true, localized: true },
      ],
    },
    {
      name: 'startingPrice',
      type: 'number',
      required: true,
      admin: { description: 'Lowest package price. Shown as "from €X" and in structured data.' },
    },
    {
      name: 'packages',
      type: 'array',
      admin: { description: 'Bookable packages. Clients pay a deposit online via Stripe.' },
      fields: [
        { name: 'name', type: 'text', required: true, localized: true },
        { name: 'price', type: 'number', required: true },
        { name: 'hours', type: 'number', admin: { description: 'Coverage hours (optional).' } },
        { name: 'description', type: 'textarea', localized: true },
        { name: 'includes', type: 'text', hasMany: true, localized: true },
        { name: 'popular', type: 'checkbox', defaultValue: false },
      ],
    },
    videoField,
    faqsField,
    {
      name: 'keywords',
      type: 'text',
      hasMany: true,
      admin: { position: 'sidebar', description: 'Search phrases this page should rank for.' },
    },
    seoField,
  ],
}
