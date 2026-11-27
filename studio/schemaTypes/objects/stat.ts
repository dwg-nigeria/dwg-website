import {defineField, defineType} from 'sanity'

/**
 * A headline figure. Value, source and as-of date are all required,
 * so the site never shows an unsourced or placeholder number.
 */
export const stat = defineType({
  name: 'stat',
  title: 'Figure',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'As it should appear, e.g. "15,000+" or "32".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'e.g. "persons with disabilities reached with specialised services".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'source',
      title: 'Source',
      type: 'string',
      description: 'Document the figure comes from, e.g. "DWG 2025 Annual Report".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'asOf',
      title: 'As of',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {title: 'value', subtitle: 'label'},
  },
})
