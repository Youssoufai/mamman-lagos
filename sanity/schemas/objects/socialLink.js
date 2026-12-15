import { defineField, defineType } from 'sanity'

export const SOCIAL_PLATFORMS = [
  { title: 'Facebook', value: 'facebook' },
  { title: 'X (Twitter)', value: 'x' },
  { title: 'Instagram', value: 'instagram' },
  { title: 'YouTube', value: 'youtube' },
  { title: 'TikTok', value: 'tiktok' },
  { title: 'LinkedIn', value: 'linkedin' },
  { title: 'WhatsApp Channel', value: 'whatsapp' },
]

export default defineType({
  name: 'socialLink',
  title: 'Social profile',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      type: 'string',
      options: { list: SOCIAL_PLATFORMS },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'url',
      title: 'Profile URL',
      type: 'url',
      description: 'Only add verified official accounts.',
      validation: (r) => r.required().uri({ scheme: ['https'] }),
    }),
    defineField({ name: 'handle', title: 'Handle (optional)', type: 'string' }),
  ],
  preview: { select: { title: 'platform', subtitle: 'url' } },
})
