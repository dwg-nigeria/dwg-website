import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageWithAlt} from '../objects/fields'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    {name: 'identity', title: 'Identity', default: true},
    {name: 'contact', title: 'Contact'},
    {name: 'safeguarding', title: 'Safeguarding'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Site name',
      type: 'string',
      group: 'identity',
      initialValue: 'Disability Working Group Nigeria',
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'shortName', title: 'Short name', type: 'string', group: 'identity', initialValue: 'DWG'}),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      group: 'identity',
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: 'description',
      title: 'Default search description',
      type: 'text',
      rows: 3,
      group: 'identity',
      validation: (Rule) => Rule.max(160),
    }),
    imageWithAlt('logo', 'Logo'),
    defineField({name: 'email', title: 'Contact email', type: 'string', group: 'contact'}),
    defineField({name: 'phone', title: 'Phone', type: 'string', group: 'contact'}),
    defineField({name: 'address', title: 'Address', type: 'text', rows: 3, group: 'contact'}),
    defineField({
      name: 'officeHours',
      title: 'Office hours / visiting note',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'social',
      title: 'Social media',
      type: 'array',
      group: 'contact',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {
              name: 'platform',
              type: 'string',
              options: {list: ['Facebook', 'X', 'LinkedIn', 'Instagram', 'YouTube', 'WhatsApp']},
              validation: (Rule) => Rule.required(),
            },
            {name: 'url', type: 'url', validation: (Rule) => Rule.required()},
          ],
          preview: {select: {title: 'platform', subtitle: 'url'}},
        }),
      ],
    }),
    defineField({
      name: 'safeguardingText',
      title: 'Safeguarding / PSEA notice',
      type: 'text',
      rows: 4,
      group: 'safeguarding',
      description:
        'Short notice shown in the footer and contact page. Do not collect reports on this website; point to official channels.',
    }),
    defineField({
      name: 'safeguardingLinks',
      title: 'Safeguarding / PSEA reporting channels',
      type: 'array',
      group: 'safeguarding',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'label', type: 'string', validation: (Rule) => Rule.required()},
            {name: 'url', type: 'url', validation: (Rule) => Rule.uri({scheme: ['http', 'https', 'mailto', 'tel']})},
          ],
          preview: {select: {title: 'label', subtitle: 'url'}},
        }),
      ],
    }),
    defineField({
      name: 'newsletterUrl',
      title: 'Newsletter signup form URL',
      type: 'url',
      group: 'contact',
      description: 'Mailchimp (or similar) hosted signup page. Leave empty to hide the newsletter block.',
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroHeading',
      title: 'Hero heading',
      type: 'string',
      validation: (Rule) => Rule.required().max(90),
    }),
    defineField({name: 'heroText', title: 'Hero text', type: 'text', rows: 3, validation: (Rule) => Rule.max(300)}),
    imageWithAlt('heroImage', 'Hero image'),
    defineField({
      name: 'intro',
      title: 'Who we are (short)',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'areasOfWork',
      title: 'Areas of work',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'areaOfWork',
          fields: [
            {name: 'title', type: 'string', validation: (Rule) => Rule.required()},
            {name: 'summary', type: 'text', rows: 3},
          ],
          preview: {select: {title: 'title', subtitle: 'summary'}},
        }),
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Key figures',
      description: 'Each figure needs a source and date. The block is hidden when empty.',
      type: 'array',
      of: [defineArrayMember({type: 'stat'})],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'featuredResources',
      title: 'Featured resources',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'resource'}]})],
      validation: (Rule) => Rule.max(3),
    }),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})
