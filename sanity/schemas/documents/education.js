import { BookIcon } from '@sanity/icons/Book'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'
import { verificationFields } from '../objects/verification'

export default defineType({
  name: 'education',
  title: 'Education',
  type: 'document',
  icon: BookIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({ name: 'qualification', title: 'Qualification', type: 'string', description: 'e.g. B.Sc. Business Administration', validation: (r) => r.required() }),
    defineField({ name: 'institution', title: 'Institution', type: 'string', description: 'Leave blank until confirmed.' }),
    defineField({ name: 'startYear', title: 'Start year', type: 'string' }),
    defineField({ name: 'endYear', title: 'Completion year', type: 'string' }),
    defineField({ name: 'notes', title: 'Notes (public)', type: 'text', rows: 2 }),
    ...verificationFields,
    orderRankField({ type: 'education' }),
  ],
  preview: {
    select: { title: 'qualification', institution: 'institution', verified: 'verified' },
    prepare: ({ title, institution, verified }) => ({
      title,
      subtitle: `${institution || 'Institution to be confirmed'}${verified ? '' : ' · hidden until verified'}`,
    }),
  },
})
