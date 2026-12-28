import {PresentationIcon} from '@sanity/icons/Presentation'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {isUniquePerEvent} from './lib/isUniquePerEvent'
import {validateTime24} from './lib/timeValidation'

export const session = defineType({
  name: 'session',
  type: 'document',
  icon: PresentationIcon,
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
      description: 'Panel talks: use the same title on each panelist row in the runner sheet.',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96, isUnique: isUniquePerEvent},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'abstract',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 6,
    }),
    defineField({
      name: 'track',
      type: 'string',
      description: 'Free text — tracks may change each event.',
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'e.g. In-person, Level Up',
    }),
    defineField({
      name: 'startTime',
      type: 'string',
      description: '24-hour Eastern time, e.g. 09:00 or 14:30',
      validation: (rule) => rule.custom(validateTime24),
    }),
    defineField({
      name: 'room',
      type: 'string',
      description:
        'Venue-specific room name (leave blank for archived years across venue changes).',
    }),
    defineField({
      name: 'durationMinutes',
      title: 'Duration (minutes)',
      type: 'number',
      initialValue: 60,
      validation: (rule) => rule.min(1).max(480),
    }),
    defineField({
      name: 'isPanel',
      title: 'Panel session',
      type: 'boolean',
      initialValue: false,
      description: 'Optional flag for organizer reference; site groups by matching title.',
    }),
    defineField({
      name: 'participants',
      title: 'Speakers',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sessionParticipant',
          fields: [
            defineField({
              name: 'speaker',
              type: 'reference',
              to: [{type: 'speaker'}],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'sortOrder',
              type: 'number',
              description: 'Avatar order on session cards (lower first).',
              initialValue: 0,
            }),
            defineField({
              name: 'isModerator',
              title: 'Moderator',
              type: 'boolean',
              initialValue: false,
              description: 'Mark panel moderators — shown separately on session cards.',
            }),
          ],
          preview: {
            select: {
              title: 'speaker.name',
              media: 'speaker.headshot',
              isModerator: 'isModerator',
            },
            prepare: ({title, media, isModerator}) => ({
              title: isModerator ? `${title ?? 'Speaker'} (Moderator)` : title,
              media,
            }),
          },
        }),
      ],
      validation: (rule) =>
        rule.required().min(1).error('Every session needs at least one speaker.'),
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
      title: title ?? 'Untitled session',
      subtitle: [year, track, time].filter(Boolean).join(' · '),
    }),
  },
})
