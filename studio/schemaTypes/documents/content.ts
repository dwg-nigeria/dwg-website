import {CalendarIcon} from '@sanity/icons/Calendar'
import {DocumentIcon} from '@sanity/icons/Document'
import {DocumentPdfIcon} from '@sanity/icons/DocumentPdf'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {TagIcon} from '@sanity/icons/Tag'
import {UsersIcon} from '@sanity/icons/Users'
import {CaseIcon} from '@sanity/icons/Case'
import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageWithAlt, richText, seoDescription, slugField, statesField} from '../objects/fields'

const themesField = defineField({
  name: 'themes',
  title: 'Themes',
  type: 'array',
  of: [defineArrayMember({type: 'reference', to: [{type: 'theme'}]})],
})

export const theme = defineType({
  name: 'theme',
  title: 'Theme',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    slugField(),
  ],
})

/** Slugs used by the website's own sections and files. A page with one of these would clash with them.
 * Keep in sync with RESERVED_PAGE_SLUGS in web/src/lib/queries.ts. */
const ROUTE_SLUGS = ['news', 'events', 'resources', 'members', 'search', '404', 'pagefind', 'fonts', '_astro', 'sitemap.xml', 'robots.txt']

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  description: 'Fixed pages such as About, Membership, Accessibility and Privacy.',
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    {
      ...slugField(),
      validation: (Rule) =>
        Rule.required().custom((slug?: {current?: string}) =>
          slug?.current && ROUTE_SLUGS.includes(slug.current)
            ? `"${slug.current}" is used by a section of the website. Choose another URL slug.`
            : true,
        ),
    },
    defineField({name: 'summary', title: 'Intro line', type: 'text', rows: 2}),
    richText(),
    seoDescription,
  ],
  preview: {select: {title: 'title', subtitle: 'slug.current'}},
})

export const post = defineType({
  name: 'post',
  title: 'News',
  type: 'document',
  icon: BlockContentIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required().max(120)}),
    slugField(),
    defineField({
      name: 'publishedAt',
      title: 'Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      description: 'One or two sentences shown on news lists. Max 200 characters.',
      validation: (Rule) => Rule.required().max(200),
    }),
    imageWithAlt('image', 'Main image'),
    richText(),
    themesField,
    defineField({
      name: 'relatedResources',
      title: 'Related resources',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'resource'}]})],
    }),
    seoDescription,
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'image'}},
})

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    slugField(),
    defineField({
      name: 'eventType',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          {title: 'Coordination meeting', value: 'coordination'},
          {title: 'International day', value: 'international-day'},
          {title: 'Training', value: 'training'},
          {title: 'Workshop', value: 'workshop'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'start', title: 'Starts', type: 'datetime', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'showTime',
      title: 'Show start time',
      type: 'boolean',
      initialValue: true,
      description: 'Untick when only the date is known (the time is then hidden on the site).',
    }),
    defineField({
      name: 'end',
      title: 'Ends',
      type: 'datetime',
      validation: (Rule) =>
        Rule.custom((end, ctx) => {
          const start = (ctx.document as {start?: string})?.start
          if (end && start && end < start) return 'End must be after start'
          return true
        }),
    }),
    defineField({
      name: 'mode',
      title: 'Format',
      type: 'string',
      options: {list: ['In person', 'Online', 'Hybrid'], layout: 'radio'},
      initialValue: 'In person',
    }),
    defineField({name: 'venue', type: 'string'}),
    defineField({
      name: 'state',
      type: 'string',
      options: {list: ['Borno', 'Adamawa', 'Yobe', 'FCT', 'Other']},
    }),
    defineField({name: 'lga', title: 'LGA', type: 'string'}),
    defineField({name: 'onlineLink', title: 'Online meeting link', type: 'url'}),
    defineField({name: 'registrationLink', title: 'Registration link', type: 'url'}),
    defineField({name: 'summary', type: 'text', rows: 3, validation: (Rule) => Rule.max(200)}),
    richText('description', 'Description'),
    imageWithAlt('image', 'Image'),
    defineField({
      name: 'relatedResources',
      title: 'Related resources (minutes, presentations)',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'resource'}]})],
    }),
  ],
  orderings: [{title: 'Date, newest first', name: 'startDesc', by: [{field: 'start', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'start'}},
})

export const resource = defineType({
  name: 'resource',
  title: 'Resource',
  type: 'document',
  icon: DocumentPdfIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    slugField(),
    defineField({
      name: 'resourceType',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          {title: 'Report', value: 'report'},
          {title: 'Assessment', value: 'assessment'},
          {title: 'Tool or guidance', value: 'guidance'},
          {title: 'Meeting minutes', value: 'minutes'},
          {title: 'Presentation', value: 'presentation'},
          {title: 'Advocacy brief', value: 'brief'},
          {title: 'Terms of Reference', value: 'tor'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'publishedAt', title: 'Publication date', type: 'date', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({
      name: 'file',
      title: 'File',
      type: 'file',
      options: {accept: '.pdf,.docx,.xlsx,.pptx'},
      description: 'Compress PDFs before upload where possible: many readers are on mobile data.',
    }),
    defineField({
      name: 'externalUrl',
      title: 'External link',
      type: 'url',
      description: 'Use instead of a file when the document lives elsewhere (e.g. ReliefWeb).',
    }),
    defineField({
      name: 'accessibleFormat',
      title: 'Accessible format available',
      type: 'boolean',
      description: 'Tick if the file is tagged/accessible PDF or Word, readable by screen readers.',
      initialValue: false,
    }),
    defineField({
      name: 'language',
      type: 'string',
      options: {list: ['English', 'Hausa', 'Kanuri', 'Fulfulde', 'Other']},
      initialValue: 'English',
    }),
    defineField({
      name: 'publishers',
      title: 'Published by',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'organisation'}]})],
    }),
    statesField('states', 'States covered'),
    themesField,
    imageWithAlt('cover', 'Cover image'),
  ],
  validation: (Rule) =>
    Rule.custom((doc) => {
      const d = doc as {file?: unknown; externalUrl?: string} | undefined
      if (d && !d.file && !d.externalUrl) return 'Add a file or an external link'
      return true
    }),
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'resourceType'}},
})

export const organisation = defineType({
  name: 'organisation',
  title: 'Organisation',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'acronym', type: 'string'}),
    slugField('name'),
    defineField({
      name: 'orgType',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          {title: 'Organisation of Persons with Disabilities (OPD)', value: 'opd'},
          {title: 'National NGO', value: 'nngo'},
          {title: 'International NGO', value: 'ingo'},
          {title: 'Government', value: 'government'},
          {title: 'UN agency', value: 'un'},
          {title: 'Donor', value: 'donor'},
          {title: 'Academic / research', value: 'academic'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'roles',
      title: 'Relationship to DWG',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {
        list: [
          {title: 'Member', value: 'member'},
          {title: 'Partner', value: 'partner'},
          {title: 'Donor', value: 'donor'},
        ],
      },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'opdLed',
      title: 'Led by persons with disabilities',
      type: 'boolean',
      initialValue: false,
    }),
    statesField('states', 'States of operation'),
    defineField({name: 'website', type: 'url'}),
    defineField({name: 'yearJoined', title: 'Year joined DWG', type: 'number', validation: (Rule) => Rule.min(2015).max(2100).integer()}),
    defineField({
      name: 'active',
      type: 'boolean',
      initialValue: true,
      description: 'Untick to hide from the directory without deleting.',
    }),
    imageWithAlt('logo', 'Logo'),
    defineField({name: 'description', title: 'Short description', type: 'text', rows: 3, validation: (Rule) => Rule.max(300)}),
  ],
  orderings: [{title: 'Name A-Z', name: 'nameAsc', by: [{field: 'name', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'orgType', media: 'logo'}},
})

export const person = defineType({
  name: 'person',
  title: 'Leadership',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'role', title: 'Role in DWG', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'organisation', type: 'reference', to: [{type: 'organisation'}]}),
    imageWithAlt('photo', 'Photo'),
    defineField({
      name: 'photoConsent',
      title: 'Consent to publish photo confirmed',
      type: 'boolean',
      initialValue: false,
      validation: (Rule) =>
        Rule.custom((consent, ctx) => {
          const photo = (ctx.document as {photo?: {asset?: unknown}})?.photo
          if (photo?.asset && !consent) return 'Confirm consent before publishing a photo'
          return true
        }),
    }),
    defineField({name: 'bio', type: 'text', rows: 3, validation: (Rule) => Rule.max(400)}),
    defineField({name: 'termStart', title: 'Term start', type: 'date'}),
    defineField({name: 'order', title: 'Display order', type: 'number', initialValue: 10}),
    defineField({name: 'active', type: 'boolean', initialValue: true}),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
})

export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({name: 'question', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'answer', type: 'text', rows: 5, validation: (Rule) => Rule.required()}),
    defineField({
      name: 'category',
      type: 'string',
      options: {list: ['About DWG', 'Membership', 'Disability inclusion', 'Other']},
    }),
    defineField({name: 'order', type: 'number', initialValue: 10}),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'question', subtitle: 'category'}},
})
