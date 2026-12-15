import { TargetIcon } from '@sanity/icons/Target'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const PRIORITY_AREAS = [
  { title: 'Education', value: 'education' },
  { title: 'Healthcare', value: 'healthcare' },
  { title: 'Infrastructure', value: 'infrastructure' },
  { title: 'Youth development', value: 'youth' },
  { title: 'Employment', value: 'employment' },
  { title: 'Entrepreneurship', value: 'entrepreneurship' },
  { title: 'Agriculture', value: 'agriculture' },
  { title: 'Women & community development', value: 'community' },
]

export default defineType({
  name: 'priority',
  title: 'Vision & priority',
  type: 'document',
  icon: TargetIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'area', title: 'Area', type: 'string', options: { list: PRIORITY_AREAS } }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      description: 'One or two sentences shown on the homepage.',
      validation: (r) => r.max(260),
    }),
    defineField({ name: 'explanation', title: 'Explanation', type: 'richText' }),
    defineField({
      name: 'proposals',
      title: 'Published proposals',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description: 'Specific, approved commitments only. Each line is one proposal.',
    }),
    defineField({ name: 'beneficiaries', title: 'Intended beneficiaries', type: 'string', description: 'Only if verified.' }),
    defineField({
      name: 'image',
      title: 'Supporting image',
      type: 'accessibleImage',
      description: 'Illustrative image. Do not use photographs that misrepresent real events or people.',
    }),
    defineField({
      name: 'approved',
      title: 'Approved for publication',
      type: 'boolean',
      initialValue: false,
      description: 'Only approved priorities appear on the website.',
    }),
    orderRankField({ type: 'priority' }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo' }),
  ],
  preview: {
    select: { title: 'title', approved: 'approved', media: 'image' },
    prepare: ({ title, approved, media }) => ({ title, subtitle: approved ? 'Approved' : 'Draft position (hidden)', media }),
  },
})
