import { defineField, defineType } from 'sanity'

/** Image with mandatory alt text, optional caption and credit. */
export default defineType({
  name: 'accessibleImage',
  title: 'Image',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description:
        'Describe what the photo shows for people using screen readers (e.g. "Mahmood Mamman Lagos speaking at a town hall in Doka"). Required.',
      validation: (rule) => rule.required().max(180).warning('Keep alt text under 180 characters.'),
    }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
    defineField({
      name: 'credit',
      title: 'Photo credit',
      type: 'string',
      description: 'Photographer or source, if it should be shown.',
    }),
  ],
})
