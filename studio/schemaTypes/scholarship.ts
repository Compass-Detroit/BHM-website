import {SparklesIcon} from '@sanity/icons/Sparkles'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {isUniquePerEvent} from './lib/isUniquePerEvent'

export const scholarship = defineType({
  name: 'scholarship',
  type: 'document',
  icon: SparklesIcon,
  fields: [
    defineField({
      name: 'event',
      type: 'reference',
      to: [{type: 'event'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'organizationName',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'Awarding organization name (e.g. Compass Detroit, NSBE Detroit).',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'organizationName', maxLength: 96, isUnique: isUniquePerEvent},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'partner',
      type: 'reference',
      to: [{type: 'partner'}],
      description: 'Optional link to the matching partner record.',
    }),
    defineField({
      name: 'logo',
      type: 'image',
      options: {hotspot: false},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description: 'Falls back to the organization name when blank.',
        }),
      ],
    }),
    defineField({
      name: 'url',
      title: 'Website',
      type: 'url',
    }),
    defineField({
      name: 'winners',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'scholarshipWinner',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'position',
              type: 'string',
            }),
            defineField({
              name: 'organization',
              type: 'string',
            }),
            defineField({
              name: 'conference',
              type: 'string',
              description: 'Conference awarded (e.g. AfroTech Conference).',
            }),
            defineField({
              name: 'conferenceUrl',
              title: 'Conference URL',
              type: 'url',
            }),
            defineField({
              name: 'photo',
              type: 'image',
              options: {hotspot: true},
            }),
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'conference',
              media: 'photo',
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'sortOrder',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first.',
    }),
    defineField({
      name: 'published',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'organizationName',
      media: 'logo',
      year: 'event.year',
      winners: 'winners',
    },
    prepare: ({title, media, year, winners}) => {
      const count = Array.isArray(winners) ? winners.length : 0
      const winnersLabel = count === 1 ? '1 winner' : `${count} winners`
      return {
        title: title ?? 'Unnamed scholarship',
        subtitle: [year, winnersLabel].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
