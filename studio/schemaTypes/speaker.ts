import {UserIcon} from '@sanity/icons/User'
import {defineField, defineType} from 'sanity'
import {isUniquePerEvent} from './lib/isUniquePerEvent'

export const speaker = defineType({
  name: 'speaker',
  type: 'document',
  icon: UserIcon,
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
      description: 'Stable key per event for n8n upserts (e.g. jenna-ritten).',
      group: 'profile',
    }),
    defineField({
      name: 'headshot',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
      group: 'profile',
    }),
    defineField({
      name: 'bio',
      type: 'text',
      rows: 6,
      validation: (rule) => rule.required(),
      group: 'profile',
    }),
    defineField({
      name: 'organization',
      type: 'string',
      validation: (rule) => rule.required(),
      group: 'profile',
    }),
    defineField({
      name: 'position',
      type: 'string',
      validation: (rule) => rule.required(),
      group: 'profile',
    }),
    defineField({
      name: 'isWTM',
      title: 'Women Techmakers Ambassador',
      type: 'boolean',
      initialValue: false,
      group: 'profile',
    }),
    defineField({
      name: 'isGDE',
      title: 'Google Developer Expert',
      type: 'boolean',
      initialValue: false,
      group: 'profile',
    }),
    defineField({
      name: 'featuredSession',
      type: 'reference',
      to: [{type: 'session'}],
      description:
        'Session shown on the speaker grid card. If empty, the site uses the first session in import order.',
      group: 'profile',
    }),
    defineField({
      name: 'published',
      type: 'boolean',
      initialValue: true,
      description: 'Unpublish to hide this speaker without deleting the document.',
      group: 'profile',
    }),
    defineField({
      name: 'email',
      type: 'string',
      group: 'social',
      description: 'Organizer use only — exclude from public site queries.',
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
      title: 'GitHub',
      type: 'string',
      group: 'social',
    }),
    defineField({
      name: 'instagram',
      type: 'string',
      group: 'social',
    }),
    defineField({
      name: 'mastodon',
      title: 'Mastodon URL',
      type: 'url',
      group: 'social',
    }),
    defineField({
      name: 'website',
      type: 'url',
      group: 'social',
    }),
    defineField({
      name: 'importKey',
      type: 'string',
      readOnly: true,
      group: 'import',
      description: 'Optional row identifier from the runner sheet.',
    }),
    defineField({
      name: 'headshotFilename',
      type: 'string',
      group: 'import',
      description: 'Drive filename used on last import (e.g. JennaRitten.jpg).',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'organization',
      media: 'headshot',
      year: 'event.year',
    },
    prepare: ({title, subtitle, media, year}) => ({
      title: title ?? 'Unnamed speaker',
      subtitle: [year, subtitle].filter(Boolean).join(' · '),
      media,
    }),
  },
})
