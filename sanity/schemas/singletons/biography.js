import { UserIcon } from '@sanity/icons/User'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { verificationFields } from '../objects/verification'

export default defineType({
  name: 'biography',
  title: 'Biography',
  type: 'document',
  icon: UserIcon,
  groups: [
    { name: 'summary', title: 'Summary', default: true },
    { name: 'story', title: 'Full biography' },
    { name: 'achievements', title: 'Achievements' },
    { name: 'media', title: 'Photographs' },
  ],
  fields: [
    defineField({
      name: 'summary',
      title: 'Short biography',
      type: 'text',
      rows: 4,
      group: 'summary',
      description: 'Two or three verified sentences. Used at the top of the About page.',
    }),
    defineField({ name: 'personalBackground', title: 'Personal background', type: 'richText', group: 'story' }),
    defineField({ name: 'professionalJourney', title: 'Professional journey', type: 'richText', group: 'story' }),
    defineField({ name: 'publicInvolvement', title: 'Public involvement', type: 'richText', group: 'story' }),
    defineField({
      name: 'achievements',
      title: 'Verified achievements',
      type: 'array',
      group: 'achievements',
      description: 'Only achievements marked as verified will appear on the website.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'achievement',
          fields: [
            defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'year', type: 'string' }),
            defineField({ name: 'description', type: 'text', rows: 3 }),
            ...verificationFields,
          ],
          preview: {
            select: { title: 'title', year: 'year', verified: 'verified' },
            prepare: ({ title, year, verified }) => ({
              title,
              subtitle: `${year || ''} ${verified ? '· Verified' : '· Not yet verified (hidden)'}`,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'photographs',
      title: 'Biography photographs',
      type: 'array',
      group: 'media',
      of: [{ type: 'accessibleImage' }],
      description: 'Authentic photographs only.',
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Biography' }) },
})
