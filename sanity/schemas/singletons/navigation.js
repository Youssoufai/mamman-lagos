import { MenuIcon } from '@sanity/icons/Menu'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'mainLinks',
      title: 'Main menu',
      type: 'array',
      of: [{ type: 'navLink' }],
      description: 'Leave empty to use the default menu.',
      validation: (r) => r.max(8),
    }),
    defineField({
      name: 'footerLinks',
      title: 'Footer links',
      type: 'array',
      of: [{ type: 'navLink' }],
      description: 'Leave empty to use the default footer links.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Navigation' }) },
})
