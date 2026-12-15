import { InboxIcon } from '@sanity/icons/Inbox'
import { defineField, defineType } from 'sanity'

/** Messages sent through the website contact form. Created by the server only. */
export default defineType({
  name: 'contactSubmission',
  title: 'Contact message',
  type: 'document',
  icon: InboxIcon,
  readOnly: ({ currentUser }) => !currentUser?.roles?.some((r) => r.name === 'administrator'),
  fields: [
    defineField({ name: 'name', type: 'string', readOnly: true }),
    defineField({ name: 'email', type: 'string', readOnly: true }),
    defineField({ name: 'subject', type: 'string', readOnly: true }),
    defineField({ name: 'message', type: 'text', readOnly: true }),
    defineField({ name: 'consentToUpdates', title: 'Agreed to receive updates', type: 'boolean', readOnly: true }),
    defineField({ name: 'submittedAt', type: 'datetime', readOnly: true }),
    defineField({
      name: 'status',
      type: 'string',
      options: { list: ['New', 'In progress', 'Replied', 'Closed'], layout: 'radio' },
      initialValue: 'New',
    }),
    defineField({ name: 'internalNotes', title: 'Internal notes', type: 'text', rows: 3 }),
  ],
  orderings: [{ title: 'Newest first', name: 'submittedDesc', by: [{ field: 'submittedAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'subject', name: 'name', status: 'status', date: 'submittedAt' },
    prepare: ({ title, name, status, date }) => ({
      title: title || 'Message',
      subtitle: `${name || ''} · ${status || 'New'} · ${date ? new Date(date).toLocaleDateString('en-GB') : ''}`,
    }),
  },
})
