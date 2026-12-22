import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineField, defineType} from 'sanity'

const STATUS_OPTIONS = [
  {title: 'Upcoming', value: 'upcoming'},
  {title: 'Active', value: 'active'},
  {title: 'Past', value: 'past'},
]

const STATUS_LABELS: Record<string, string> = Object.fromEntries(
  STATUS_OPTIONS.map(({title, value}) => [value, title]),
)

export const event = defineType({
  name: 'event',
  type: 'document',
  icon: CalendarIcon,
  groups: [
    {name: 'details', title: 'Details', default: true},
    {name: 'venue', title: 'Venue & Links'},
    {name: 'import', title: 'Import'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'e.g. Black History Month Innovation Summit 2027',
      group: 'details',
    }),
    defineField({
      name: 'year',
      type: 'number',
      validation: (rule) => rule.required().integer().min(2020).max(2100),
      group: 'details',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
      group: 'details',
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: STATUS_OPTIONS,
        layout: 'radio',
      },
      initialValue: 'upcoming',
      validation: (rule) => rule.required(),
      group: 'details',
    }),
    defineField({
      name: 'isoDate',
      title: 'Event Date',
      type: 'date',
      description: 'Machine-readable event date (e.g. 2027-02-27).',
      group: 'details',
    }),
    defineField({
      name: 'displayDate',
      type: 'string',
      description: 'Formatted date shown on the site (e.g. Saturday, February 27, 2027).',
      group: 'details',
    }),
    defineField({
      name: 'timeRange',
      type: 'string',
      description: 'Optional event hours once finalized (e.g. 8:00 AM – 6:00 PM).',
      group: 'details',
    }),
    defineField({
      name: 'timezone',
      type: 'string',
      initialValue: 'America/Detroit',
      description: 'Session times are interpreted in this timezone.',
      group: 'details',
    }),
    defineField({
      name: 'venue',
      type: 'object',
      group: 'venue',
      fields: [
        defineField({
          name: 'name',
          type: 'string',
          description: 'e.g. Hollywood Casino Hotel at Greektown',
        }),
        defineField({
          name: 'room',
          type: 'string',
          description: 'e.g. Conference Center',
        }),
        defineField({
          name: 'address',
          type: 'string',
          description: 'e.g. 555 E. Lafayette St, Detroit, MI 48226',
        }),
        defineField({
          name: 'parkingNote',
          type: 'text',
          rows: 2,
          description: 'e.g. Parking details coming soon.',
        }),
      ],
    }),
    defineField({
      name: 'ticketsUrl',
      title: 'Tickets URL',
      type: 'url',
      group: 'venue',
    }),
    defineField({
      name: 'speakersUrl',
      title: 'Call for Speakers URL',
      type: 'url',
      group: 'venue',
    }),
    defineField({
      name: 'sheetId',
      title: 'Google Sheet ID',
      type: 'string',
      description: 'Runner master sheet for n8n import (optional if stored in n8n).',
      group: 'import',
    }),
    defineField({
      name: 'driveFolderId',
      title: 'Google Drive folder ID',
      type: 'string',
      description: 'Headshots folder for this event year (FirstnameLastname.jpg).',
      group: 'import',
    }),
  ],
  preview: {
    select: {title: 'title', year: 'year', status: 'status'},
    prepare: ({title, year, status}) => ({
      title: title ?? 'Untitled event',
      subtitle: [year ? String(year) : null, status ? (STATUS_LABELS[status] ?? status) : null]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
