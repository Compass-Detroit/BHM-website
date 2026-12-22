import {ClockIcon} from '@sanity/icons/Clock'
import {defineField, defineType} from 'sanity'
import {isUniquePerEvent} from './lib/isUniquePerEvent'
import {validateTime24} from './lib/timeValidation'

export const activity = defineType({
  name: 'activity',
  type: 'document',
  icon: ClockIcon,
  fields: [
    defineField({
      name: 'event',
      type: 'reference',
      to: [{type: 'event'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'e.g. Check-In & Breakfast, Resume Review & Mock Interviews',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: (doc) => [doc.title, doc.startTime].filter(Boolean).join('-'),
        maxLength: 96,
        isUnique: isUniquePerEvent,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'track',
      type: 'string',
      description: 'Must match schedule track name (e.g. Level Up, Careers).',
    }),
    defineField({
      name: 'startTime',
      type: 'string',
      description: '24-hour Eastern time, e.g. 08:00 or 14:00',
      validation: (rule) => rule.custom(validateTime24),
    }),
    defineField({
      name: 'endTime',
      type: 'string',
      description: '24-hour Eastern time, e.g. 09:00 or 16:00',
      validation: (rule) =>
        rule.custom((value, context) => {
          const formatCheck = validateTime24(value)
          if (formatCheck !== true) return formatCheck
          const startTime = context.document?.startTime
          if (
            value &&
            typeof startTime === 'string' &&
            validateTime24(startTime) === true &&
            value <= startTime
          ) {
            return 'End time must be after start time'
          }
          return true
        }),
    }),
    defineField({
      name: 'room',
      type: 'string',
      description: 'Include preposition if needed (e.g. in Town Square, at Lumen Detroit).',
    }),
    defineField({
      name: 'content',
      type: 'text',
      rows: 3,
      description: 'Optional intro text shown above the CTA link.',
    }),
    defineField({
      name: 'cta',
      title: 'Call to Action',
      type: 'object',
      fields: [
        defineField({
          name: 'text',
          type: 'string',
          description: 'Visible link label (e.g. Get an appointment with a mentor).',
        }),
        defineField({
          name: 'url',
          title: 'URL',
          type: 'url',
        }),
        defineField({
          name: 'ariaLabel',
          title: 'ARIA Label',
          type: 'string',
          description:
            'Optional accessible name (must contain the visible link text for WCAG 2.5.3).',
        }),
      ],
    }),
    defineField({
      name: 'sortOrder',
      type: 'number',
      initialValue: 0,
      description: 'Tie-breaker when two activities share a start time (lower first).',
    }),
    defineField({
      name: 'published',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'importKey',
      type: 'string',
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      track: 'track',
      time: 'startTime',
      year: 'event.year',
    },
    prepare: ({title, track, time, year}) => ({
      title: title ?? 'Untitled activity',
      subtitle: [year, track, time].filter(Boolean).join(' · '),
    }),
  },
})
