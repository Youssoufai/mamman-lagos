import { ImageIcon } from '@sanity/icons/Image'
import { defineField, defineType } from 'sanity'
import { GALLERY_CATEGORIES } from '../../../lib/site'


export default defineType({
  name: 'galleryImage',
  title: 'Gallery item',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({ name: 'image', type: 'accessibleImage', validation: (r) => r.required() }),
    defineField({ name: 'category', type: 'string', options: { list: GALLERY_CATEGORIES }, validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'videoUrl', title: 'Video link (optional)', type: 'url', description: 'Makes this item a video preview that opens the video.' }),
    defineField({ name: 'featured', title: 'Show on homepage', type: 'boolean', initialValue: false }),
    defineField({
      name: 'publishedAt',
      title: 'Publish from',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: {
    select: { title: 'image.caption', alt: 'image.alt', category: 'category', media: 'image' },
    prepare: ({ title, alt, category, media }) => ({ title: title || alt || 'Untitled photo', subtitle: category, media }),
  },
})
