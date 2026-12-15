import { StarIcon } from '@sanity/icons/Star'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'campaign',
  title: 'Campaign 2027',
  type: 'document',
  icon: StarIcon,
  groups: [
    { name: 'candidate', title: 'Candidate', default: true },
    { name: 'statements', title: 'Statements' },
  ],
  fields: [
    defineField({ name: 'party', type: 'string', group: 'candidate', initialValue: 'All Progressives Congress (APC)' }),
    defineField({ name: 'office', title: 'Office sought', type: 'string', group: 'candidate', initialValue: 'Member, Kaduna State House of Assembly' }),
    defineField({ name: 'constituency', type: 'string', group: 'candidate', initialValue: 'Doka/Gabasawa State Constituency' }),
    defineField({ name: 'state', type: 'string', group: 'candidate', initialValue: 'Kaduna State' }),
    defineField({ name: 'election', type: 'string', group: 'candidate', initialValue: '2027 State House of Assembly elections' }),
    defineField({
      name: 'portrait',
      title: 'Campaign portrait',
      type: 'accessibleImage',
      group: 'candidate',
      description: 'Optional authentic campaign photograph for the Campaign 2027 page. Falls back to the official portrait in Site settings. Portrait orientation (4:5) works best.',
    }),
    defineField({
      name: 'electionDate',
      title: 'Election date',
      type: 'date',
      group: 'candidate',
      description: 'Only enter once confirmed by INEC.',
    }),
    defineField({
      name: 'introduction',
      title: 'Campaign introduction',
      type: 'text',
      rows: 4,
      group: 'statements',
      description: 'Factual introduction to the candidacy. Approved wording only.',
    }),
    defineField({
      name: 'statements',
      title: 'Published campaign statements',
      type: 'richText',
      group: 'statements',
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Campaign 2027' }) },
})
