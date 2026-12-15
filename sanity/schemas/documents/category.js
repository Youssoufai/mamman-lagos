import { TagIcon } from '@sanity/icons/Tag'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'category',
  title: 'News category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'description', type: 'text', rows: 2 }),
  ],
})
