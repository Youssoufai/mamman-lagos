import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'seo',
  title: 'Search & sharing',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Search title',
      type: 'string',
      description: 'Shown in Google results and browser tabs. Leave blank to use the page title.',
      validation: (rule) => rule.max(65).warning('Titles over 65 characters may be cut off.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Search description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(165).warning('Descriptions over 165 characters may be cut off.'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Social sharing image',
      type: 'image',
      description: 'Used when the page is shared on WhatsApp, Facebook or X. Ideal size 1200 × 630.',
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
