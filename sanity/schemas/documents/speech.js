import { MicrophoneIcon } from '@sanity/icons/Microphone'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'speech',
  title: 'Speech or statement',
  type: 'document',
  icon: MicrophoneIcon,
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Web address', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'kind', title: 'Type', type: 'string', options: { list: ['Speech', 'Statement', 'Remarks', 'Interview'], layout: 'radio' }, initialValue: 'Speech' }),
    defineField({ name: 'date', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'event', title: 'Event or occasion', type: 'string' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
    defineField({
      name: 'transcript',
      title: 'Full transcript',
      type: 'richText',
      description: 'Publish the text exactly as delivered or as officially released.',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'videoUrl', title: 'Video link', type: 'url' }),
    defineField({ name: 'audioUrl', title: 'Audio link', type: 'url' }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo' }),
  ],
  orderings: [{ title: 'Most recent', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', date: 'date', event: 'event' },
    prepare: ({ title, date, event }) => ({ title, subtitle: [date, event].filter(Boolean).join(' · ') }),
  },
})
