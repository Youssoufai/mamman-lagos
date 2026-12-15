import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'navLink',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'href',
      title: 'Destination',
      type: 'string',
      description: 'An internal path such as /about, or a full https:// address.',
      validation: (r) =>
        r.required().custom((v) =>
          !v || v.startsWith('/') || /^https?:\/\//.test(v) || v.startsWith('mailto:') || v.startsWith('tel:')
            ? true
            : 'Start with /, https://, mailto: or tel:',
        ),
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'href' } },
})
