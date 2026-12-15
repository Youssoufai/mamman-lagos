import { CaseIcon } from '@sanity/icons/Case'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'
import { verificationFields } from '../objects/verification'

export default defineType({
  name: 'experience',
  title: 'Professional experience',
  type: 'document',
  icon: CaseIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({ name: 'role', title: 'Role or position', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'organisation', title: 'Organisation', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      options: { list: ['Professional', 'Public service', 'Community', 'Party', 'Business'], layout: 'radio' },
      initialValue: 'Professional',
    }),
    defineField({ name: 'startYear', title: 'Start year', type: 'string' }),
    defineField({ name: 'endYear', title: 'End year', type: 'string', description: 'Leave blank if current.' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    ...verificationFields,
    orderRankField({ type: 'experience' }),
  ],
  preview: {
    select: { title: 'role', org: 'organisation', verified: 'verified' },
    prepare: ({ title, org, verified }) => ({ title, subtitle: `${org}${verified ? '' : ' · hidden until verified'}` }),
  },
})
