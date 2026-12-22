import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'
import {isUniquePerEvent} from './lib/isUniquePerEvent'

/**
 * Only team groups rendered by TeamSection belong here (compass and devteam).
 */
const TEAM_GROUP_OPTIONS = [
  {title: 'Compass organizers', value: 'compass'},
  {title: 'Dev team', value: 'devteam'},
]

const TEAM_GROUP_LABELS: Record<string, string> = Object.fromEntries(
  TEAM_GROUP_OPTIONS.map(({title, value}) => [value, title]),
)

function teamGroupLabel(value: string | undefined): string | undefined {
  if (!value) return undefined
  return TEAM_GROUP_LABELS[value] ?? value
}

export const teamMember = defineType({
  name: 'teamMember',
  type: 'document',
  icon: UsersIcon,
  groups: [
    {name: 'profile', title: 'Profile', default: true},
    {name: 'social', title: 'Social'},
    {name: 'import', title: 'Import'},
  ],
  fields: [
    defineField({
      name: 'event',
      type: 'reference',
      to: [{type: 'event'}],
      validation: (rule) => rule.required(),
      group: 'profile',
    }),
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
      group: 'profile',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'name', maxLength: 96, isUnique: isUniquePerEvent},
      validation: (rule) => rule.required(),
      description: 'Stable key per event for imports (e.g. jenna-ritten).',
      group: 'profile',
    }),
    defineField({
      name: 'headshot',
      type: 'image',
      options: {hotspot: true},
      group: 'profile',
    }),
    defineField({
      name: 'role',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'Title shown on the card (e.g. Executive Director, UX Engineer).',
      group: 'profile',
    }),
    defineField({
      name: 'organization',
      type: 'string',
      group: 'profile',
    }),
    defineField({
      name: 'university',
      type: 'string',
      group: 'profile',
    }),
    defineField({
      name: 'bio',
      type: 'text',
      rows: 6,
      group: 'profile',
    }),
    defineField({
      name: 'teamGroup',
      type: 'string',
      options: {list: TEAM_GROUP_OPTIONS},
      validation: (rule) => rule.required(),
      description: 'Which ribbon/group this person belongs to on the Leadership Team.',
      group: 'profile',
    }),
    defineField({
      name: 'commits',
      title: 'Commit count',
      type: 'number',
      description: 'Optional. Shown on the leadership team card when greater than 0.',
      group: 'profile',
      validation: (rule) => rule.min(0).integer(),
    }),
    defineField({
      name: 'sortOrder',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first within a team group.',
      group: 'profile',
    }),
    defineField({
      name: 'published',
      type: 'boolean',
      initialValue: true,
      group: 'profile',
    }),
    defineField({
      name: 'linkedIn',
      title: 'LinkedIn URL',
      type: 'url',
      group: 'social',
    }),
    defineField({
      name: 'twitter',
      title: 'Twitter handle',
      type: 'string',
      group: 'social',
    }),
    defineField({
      name: 'github',
      title: 'GitHub URL or username',
      type: 'string',
      group: 'social',
    }),
    defineField({
      name: 'importKey',
      type: 'string',
      readOnly: true,
      group: 'import',
    }),
    defineField({
      name: 'headshotFilename',
      type: 'string',
      group: 'import',
      description: 'Source filename used on last import (e.g. jenna_ritten.webp).',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      group: 'teamGroup',
      media: 'headshot',
      year: 'event.year',
    },
    prepare: ({title, subtitle, group, media, year}) => ({
      title: title ?? 'Unnamed team member',
      subtitle: [year, teamGroupLabel(group), subtitle].filter(Boolean).join(' · '),
      media,
    }),
  },
})
