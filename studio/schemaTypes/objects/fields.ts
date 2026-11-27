import {defineArrayMember, defineField} from 'sanity'

/** Nigerian states, used to tag events, resources and organisations. */
export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo',
  'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba',
  'Yobe', 'Zamfara',
]

export const statesField = (name = 'states', title = 'States') =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({type: 'string'})],
    options: {list: NIGERIAN_STATES.map((s) => ({title: s, value: s}))},
  })

/**
 * Image with mandatory alternative text.
 * DWG is a disability network: publishing an image without alt text is blocked.
 */
export const imageWithAlt = (name = 'image', title = 'Image', required = false) =>
  defineField({
    name,
    title,
    type: 'image',
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative text',
        type: 'string',
        description:
          'Describe what the image shows for screen reader users (max 150 characters). For logos, use the organisation name. Use "decorative" only if the image adds no information.',
        validation: (Rule) =>
          Rule.custom((alt, context) => {
            const parent = context.parent as {asset?: unknown} | undefined
            if (parent?.asset && !alt) return 'Alt text is required before publishing'
            return true
          }).max(150),
      }),
      defineField({name: 'credit', title: 'Photo credit', type: 'string'}),
    ],
    validation: required ? (Rule) => Rule.required() : undefined,
  })

export const slugField = (source = 'title') =>
  defineField({
    name: 'slug',
    title: 'URL slug',
    type: 'slug',
    options: {source, maxLength: 96},
    validation: (Rule) => Rule.required(),
  })

export const seoDescription = defineField({
  name: 'seoDescription',
  title: 'Search engine description',
  type: 'text',
  rows: 2,
  description: 'Shown in Google results and link previews. 150 characters or fewer.',
  validation: (Rule) => Rule.max(160),
})

/** Rich text body with headings, lists, links and inline images (alt required). */
export const richText = (name = 'body', title = 'Body') =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [
          {title: 'Normal', value: 'normal'},
          {title: 'Heading 2', value: 'h2'},
          {title: 'Heading 3', value: 'h3'},
          {title: 'Quote', value: 'blockquote'},
        ],
        marks: {
          annotations: [
            {
              name: 'link',
              type: 'object',
              title: 'Link',
              fields: [
                {
                  name: 'href',
                  type: 'url',
                  title: 'URL',
                  validation: (Rule) =>
                    Rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
                },
              ],
            },
          ],
        },
      }),
      defineArrayMember({
        type: 'image',
        options: {hotspot: true},
        fields: [
          {
            name: 'alt',
            type: 'string',
            title: 'Alternative text',
            validation: (Rule) => Rule.required().max(150),
          },
          {name: 'caption', type: 'string', title: 'Caption'},
        ],
      }),
    ],
  })
