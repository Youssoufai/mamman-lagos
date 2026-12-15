import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'article',
  title: 'News article',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'settings', title: 'Publishing' },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content', validation: (r) => r.required().max(140) }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      group: 'settings',
      options: { list: ['News', 'Announcement', 'Press release', 'Feature', 'Opinion'], layout: 'radio' },
      initialValue: 'News',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'categories', type: 'array', group: 'settings', of: [{ type: 'reference', to: [{ type: 'category' }] }] }),
    defineField({
      name: 'publishedAt',
      title: 'Publication date',
      type: 'datetime',
      group: 'settings',
      description: 'A future date keeps the article hidden until that time.',
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({ name: 'featured', title: 'Feature on News page', type: 'boolean', group: 'settings', initialValue: false }),
    defineField({ name: 'excerpt', type: 'text', rows: 3, group: 'content', validation: (r) => r.max(300) }),
    defineField({ name: 'coverImage', title: 'Cover image', type: 'accessibleImage', group: 'content' }),
    defineField({ name: 'body', type: 'richText', group: 'content', validation: (r) => r.required() }),
    defineField({ name: 'author', title: 'Byline', type: 'string', group: 'settings', initialValue: 'Media Office' }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo', group: 'seo' }),
  ],
  orderings: [{ title: 'Newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', date: 'publishedAt', kind: 'kind', media: 'coverImage' },
    prepare: ({ title, date, kind, media }) => ({
      title,
      subtitle: `${kind || ''} · ${date ? new Date(date).toLocaleDateString('en-GB') : 'No date'}`,
      media,
    }),
  },
})
