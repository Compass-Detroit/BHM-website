import {StarIcon} from '@sanity/icons/Star'
import {defineField, defineType} from 'sanity'
import {isUniquePerEvent} from './lib/isUniquePerEvent'

/**
 * Partners and sponsors share one document type. `tier` is optional because
 * BHM currently renders a flat partners grid, while keeping tier options ready
 * if sponsor tiers are introduced in a future year.
 */
const TIER_OPTIONS = [
  {title: 'Diamond', value: 'diamond'},
  {title: 'Platinum', value: 'platinum'},
  {title: 'Gold', value: 'gold'},
  {title: 'Community', value: 'community'},
  {title: 'Media', value: 'media'},
  {title: 'Fuel', value: 'fuel'},
]

const TIER_LABELS: Record<string, string> = Object.fromEntries(
  TIER_OPTIONS.map(({title, value}) => [value, title]),
)

function tierLabel(value: string | undefined): string | undefined {
  if (!value) return undefined
  return TIER_LABELS[value] ?? value
}

const STATUS_OPTIONS = [
  {title: 'Active — shows on the site', value: 'active'},
  {title: 'Prospect — in conversation', value: 'prospect'},
  {title: 'Lapsed — sponsored before, not this year', value: 'lapsed'},
  {title: 'Declined — not sponsoring', value: 'declined'},
]

const STATUS_LABELS: Record<string, string> = {
  active: 'Active',
  prospect: 'Prospect',
  lapsed: 'Lapsed',
  declined: 'Declined',
}

function statusLabel(value: string | undefined): string | undefined {
  if (!value || value === 'active') return undefined
  return STATUS_LABELS[value] ?? value
}

export const partner = defineType({
  name: 'partner',
  title: 'Partner / sponsor',
  type: 'document',
  icon: StarIcon,
  groups: [
    {name: 'profile', title: 'Profile', default: true},
    {name: 'logo', title: 'Logo'},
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
      description: 'Stable key per event for imports (e.g. compass-detroit).',
      group: 'profile',
    }),
    defineField({
      name: 'tier',
      type: 'string',
      options: {list: TIER_OPTIONS},
      description: 'Optional sponsor tier. Leave blank for the standard flat partners grid.',
      group: 'profile',
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {list: STATUS_OPTIONS},
      initialValue: 'active',
      validation: (rule) => rule.required(),
      description:
        'Only Active organizations appear on the site. Park a prospect or lapsed partner here rather than deleting them.',
      group: 'profile',
    }),
    defineField({
      name: 'url',
      title: 'Website',
      type: 'url',
      description: 'Optional. When set, the logo becomes a link.',
      group: 'profile',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
      description: 'Shown on card hover in the partners grid.',
      group: 'profile',
    }),
    defineField({
      name: 'sortOrder',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first.',
      group: 'profile',
    }),
    defineField({
      name: 'published',
      type: 'boolean',
      initialValue: true,
      description:
        'Import bookkeeping, not an editorial choice. To take a partner off the site, set Status instead.',
      group: 'profile',
    }),
    defineField({
      name: 'logo',
      type: 'image',
      options: {hotspot: false},
      group: 'logo',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description:
            'Describes the logo for screen readers. Falls back to the organization name when blank.',
        }),
      ],
    }),
    defineField({
      name: 'logoSurface',
      type: 'string',
      options: {
        list: [
          {title: 'Light tile (default)', value: 'light'},
          {title: 'Dark tile', value: 'dark'},
        ],
        layout: 'radio',
      },
      initialValue: 'light',
      description: 'Pick "Dark tile" for white/light-ink logos that need a dark background.',
      group: 'logo',
    }),
    defineField({
      name: 'importKey',
      type: 'string',
      readOnly: true,
      group: 'import',
    }),
    defineField({
      name: 'logoFilename',
      type: 'string',
      group: 'import',
      description: 'Source filename used on last import.',
    }),
  ],
  orderings: [
    {
      title: 'Sort order, then name',
      name: 'sortOrderAndName',
      by: [
        {field: 'sortOrder', direction: 'asc'},
        {field: 'name', direction: 'asc'},
      ],
    },
    {
      title: 'Tier, then sort order',
      name: 'tierAndSortOrder',
      by: [
        {field: 'tier', direction: 'asc'},
        {field: 'sortOrder', direction: 'asc'},
        {field: 'name', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      tier: 'tier',
      media: 'logo',
      year: 'event.year',
      published: 'published',
      status: 'status',
    },
    prepare: ({title, tier, media, year, published, status}) => ({
      title: title ?? 'Unnamed partner',
      subtitle: [
        year,
        tierLabel(tier),
        statusLabel(status),
        published === false ? 'unpublished' : null,
      ]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
