import { CalendarIcon } from '@sanity/icons/Calendar'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'activity',
  title: 'Public activity',
  type: 'document',
  icon: CalendarIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'media', title: 'Photos & video' },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Web address', type: 'slug', group: 'content', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'date', title: 'Date of activity', type: 'date', group: 'content', validation: (r) => r.required() }),
    defineField({ name: 'location', type: 'string', group: 'content', description: 'e.g. "Doka Ward, Kaduna North". Verified locations only.' }),
    defineField({ name: 'summary', type: 'text', rows: 3, group: 'content', validation: (r) => r.max(300) }),
    defineField({ name: 'body', title: 'Full description', type: 'richText', group: 'content' }),
    defineField({ name: 'featured', type: 'boolean', group: 'content', initialValue: false }),
    defineField({ name: 'coverImage', title: 'Cover photograph', type: 'accessibleImage', group: 'media' }),
    defineField({ name: 'gallery', title: 'Photo gallery', type: 'array', group: 'media', of: [{ type: 'accessibleImage' }], options: { layout: 'grid' } }),
    defineField({ name: 'videoUrl', title: 'Video link (YouTube or Facebook)', type: 'url', group: 'media' }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo', group: 'seo' }),
  ],
  orderings: [{ title: 'Most recent', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', date: 'date', location: 'location', media: 'coverImage' },
    prepare: ({ title, date, location, media }) => ({ title, subtitle: [date, location].filter(Boolean).join(' · '), media }),
  },
})
