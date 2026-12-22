import {CaseIcon} from '@sanity/icons/Case'
import {defineField, defineType} from 'sanity'
import {isUniquePerEvent} from './lib/isUniquePerEvent'

export const jobListing = defineType({
  name: 'jobListing',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'event',
      type: 'reference',
      to: [{type: 'event'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'Company name or "Resume Drop".',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'name', maxLength: 96, isUnique: isUniquePerEvent},
      validation: (rule) => rule.required(),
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
          description: 'Falls back to the company name when blank.',
        }),
      ],
    }),
    defineField({
      name: 'website',
      title: 'Job Board / Resume Drop URL',
      type: 'url',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isResumeDrop',
      title: 'Resume Drop entry',
      type: 'boolean',
      initialValue: false,
      description: 'Check if this card links to the summit Resume Drop instead of a company page.',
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
      title: 'name',
      media: 'logo',
      year: 'event.year',
      isResumeDrop: 'isResumeDrop',
    },
    prepare: ({title, media, year, isResumeDrop}) => ({
      title: title ?? 'Unnamed job listing',
      subtitle: [year, isResumeDrop ? 'Resume Drop' : null].filter(Boolean).join(' · '),
      media,
    }),
  },
})
