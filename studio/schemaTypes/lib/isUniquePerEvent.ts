import type {SlugIsUniqueValidator} from 'sanity'

const SANITY_API_VERSION = '2026-12-22'

/**
 * Checks slug uniqueness scoped to the document's `event` reference so returning
 * speakers, partners, team members, jobs, scholarships, sessions, and activities
 * can keep clean slugs across event years (2026, 2027, ...).
 */
export const isUniquePerEvent: SlugIsUniqueValidator = async (slug, context) => {
  const {document, getClient} = context
  const eventRef = (document?.event as {_ref?: string} | undefined)?._ref

  if (!document?._id || !document?._type || !eventRef) {
    return context.defaultIsUnique(slug, context)
  }

  const published = document._id.replace(/^drafts\./, '')
  const draft = `drafts.${published}`

  const client = getClient({apiVersion: SANITY_API_VERSION})
  const query = `!defined(*[
    _type == $docType &&
    event._ref == $eventId &&
    slug.current == $slug &&
    !(_id in [$draft, $published])
  ][0]._id)`

  return client.fetch<boolean>(query, {
    docType: document._type,
    eventId: eventRef,
    slug,
    draft,
    published,
  })
}
