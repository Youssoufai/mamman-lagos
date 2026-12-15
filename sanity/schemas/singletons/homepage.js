import { HomeIcon } from '@sanity/icons/Home'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'heroIntroduction',
      title: 'Hero introduction',
      type: 'text',
      rows: 3,
      description: 'A short, factual introduction under the name. Do not add slogans or promises that have not been approved.',
      validation: (r) => r.max(280),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero photograph',
      type: 'accessibleImage',
      description: 'Overrides the official portrait on the homepage only.',
    }),
    defineField({
      name: 'introduction',
      title: 'Introduction paragraph',
      type: 'text',
      rows: 5,
      description: 'A short biography shown below the hero. Links to the full biography.',
    }),
    defineField({
      name: 'featuredArticles',
      title: 'Featured news (optional)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'article' }] }],
      validation: (r) => r.max(3),
      description: 'Leave empty to show the latest articles automatically.',
    }),
    defineField({
      name: 'featuredActivities',
      title: 'Featured activities (optional)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'activity' }] }],
      validation: (r) => r.max(4),
      description: 'Leave empty to show the most recent activities automatically.',
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Homepage' }) },
})
