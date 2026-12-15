import { EnvelopeIcon } from '@sanity/icons/Envelope'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'contactDetails',
  title: 'Contact details',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({ name: 'email', title: 'Official email', type: 'email' }),
    defineField({ name: 'phone', title: 'Official phone', type: 'string', description: 'Include the country code, e.g. +234 …' }),
    defineField({ name: 'officeAddress', title: 'Office address', type: 'text', rows: 3 }),
    defineField({ name: 'officeHours', title: 'Office hours', type: 'string' }),
    defineField({ name: 'socialLinks', title: 'Official social media', type: 'array', of: [{ type: 'socialLink' }] }),
    defineField({
      name: 'enquiryCategories',
      title: 'Contact form subjects',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'The subjects visitors can choose on the contact form.',
      initialValue: ['General enquiry', 'Media and press', 'Invitation or event', 'Constituency matter', 'Volunteering', 'Other'],
    }),
    defineField({
      name: 'notificationEmail',
      title: 'Notification email (internal)',
      type: 'email',
      description: 'Not shown publicly. For reference: who checks the Studio inbox.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Contact details' }) },
})
