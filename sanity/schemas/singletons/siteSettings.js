import { CogIcon } from '@sanity/icons/Cog'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'identity', title: 'Identity', default: true },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Public name',
      type: 'string',
      group: 'identity',
      initialValue: 'Mahmood Mamman Lagos',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'One-line description',
      type: 'string',
      group: 'identity',
      description: 'A factual line used under the name and in search results.',
      validation: (r) => r.max(200),
    }),
    defineField({
      name: 'portrait',
      title: 'Official portrait',
      type: 'accessibleImage',
      group: 'identity',
      description: 'An authentic, recent portrait. Used on the homepage, About and Campaign pages. Portrait orientation (4:5) works best.',
    }),
    defineField({
      name: 'secondaryPortrait',
      title: 'Secondary portrait',
      type: 'accessibleImage',
      group: 'identity',
      description: 'Optional second authentic photograph for the About page.',
    }),
    defineField({
      name: 'seo',
      title: 'Default search & sharing',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
