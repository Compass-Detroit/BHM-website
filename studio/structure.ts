import type {StructureResolver} from 'sanity/structure'

const SANITY_API_VERSION = '2026-12-22'

const TIME_ORDERING = [{field: 'startTime', direction: 'asc' as const}]

const PARTNER_ORDERING = [
  {field: 'sortOrder', direction: 'asc' as const},
  {field: 'name', direction: 'asc' as const},
]

export const structure: StructureResolver = (S, context) => {
  const fetchEventsByYear = () =>
    context
      .getClient({apiVersion: SANITY_API_VERSION})
      .fetch<{_id: string; year: number; title?: string}[]>(
        '*[_type == "event" && defined(year)] | order(year desc){_id, year, title}',
        {},
        {perspective: 'published'},
      )

  const formatEventLabel = (
    eventDoc: {_id: string; year: number; title?: string},
    allEvents: {_id: string; year: number; title?: string}[],
  ) => {
    const duplicateYear = allEvents.filter((e) => e.year === eventDoc.year).length > 1
    return duplicateYear && eventDoc.title ? eventDoc.title : String(eventDoc.year)
  }

  return S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Events')
        .child(
          S.documentTypeList('event')
            .title('Events')
            .defaultOrdering([{field: 'year', direction: 'desc'}]),
        ),
      S.divider(),
      S.listItem()
        .title('Speakers')
        .child(
          S.documentTypeList('speaker')
            .title('Speakers')
            .defaultOrdering([{field: 'name', direction: 'asc'}]),
        ),
      S.listItem()
        .title('Sessions')
        .child(async () => {
          const events = await fetchEventsByYear()

          return S.list()
            .title('Sessions')
            .items([
              ...events.map((eventDoc) => {
                const label = formatEventLabel(eventDoc, events)
                return S.listItem()
                  .id(`sessions-${eventDoc._id}`)
                  .title(label)
                  .child(
                    S.documentList()
                      .id(`sessions-${eventDoc._id}-list`)
                      .title(`Sessions ${label}`)
                      .schemaType('session')
                      .apiVersion(SANITY_API_VERSION)
                      .filter('_type == "session" && event._ref == $eventId')
                      .params({eventId: eventDoc._id})
                      .defaultOrdering(TIME_ORDERING)
                      .initialValueTemplates([
                        S.initialValueTemplateItem('session-for-event', {eventId: eventDoc._id}),
                      ]),
                  )
              }),
              ...(events.length > 0 ? [S.divider()] : []),
              S.listItem()
                .title('All sessions')
                .child(
                  S.documentTypeList('session')
                    .title('All sessions')
                    .defaultOrdering(TIME_ORDERING),
                ),
            ])
        }),
      S.listItem()
        .title('Activities')
        .child(async () => {
          const events = await fetchEventsByYear()

          return S.list()
            .title('Activities')
            .items([
              ...events.map((eventDoc) => {
                const label = formatEventLabel(eventDoc, events)
                return S.listItem()
                  .id(`activities-${eventDoc._id}`)
                  .title(label)
                  .child(
                    S.documentList()
                      .id(`activities-${eventDoc._id}-list`)
                      .title(`Activities ${label}`)
                      .schemaType('activity')
                      .apiVersion(SANITY_API_VERSION)
                      .filter('_type == "activity" && event._ref == $eventId')
                      .params({eventId: eventDoc._id})
                      .defaultOrdering([...TIME_ORDERING, {field: 'sortOrder', direction: 'asc'}])
                      .initialValueTemplates([
                        S.initialValueTemplateItem('activity-for-event', {eventId: eventDoc._id}),
                      ]),
                  )
              }),
              ...(events.length > 0 ? [S.divider()] : []),
              S.listItem()
                .title('All activities')
                .child(
                  S.documentTypeList('activity')
                    .title('All activities')
                    .defaultOrdering([...TIME_ORDERING, {field: 'sortOrder', direction: 'asc'}]),
                ),
            ])
        }),
      S.divider(),
      S.listItem()
        .title('Team')
        .child(
          S.documentTypeList('teamMember')
            .title('Team members')
            .defaultOrdering([
              {field: 'teamGroup', direction: 'asc'},
              {field: 'sortOrder', direction: 'asc'},
              {field: 'name', direction: 'asc'},
            ]),
        ),
      S.listItem()
        .title('Partners')
        .child(
          S.list()
            .title('Partners & sponsors')
            .items([
              S.listItem()
                .title('Active')
                .child(
                  S.documentList()
                    .title('On the site')
                    .schemaType('partner')
                    .apiVersion(SANITY_API_VERSION)
                    .filter('_type == "partner" && (!defined(status) || status == "active")')
                    .defaultOrdering(PARTNER_ORDERING),
                ),
              S.listItem()
                .title('Pipeline & past')
                .child(
                  S.documentList()
                    .title('Not on the site')
                    .schemaType('partner')
                    .apiVersion(SANITY_API_VERSION)
                    .filter('_type == "partner" && defined(status) && status != "active"')
                    .defaultOrdering(PARTNER_ORDERING),
                ),
              S.divider(),
              S.listItem()
                .title('All partners')
                .child(
                  S.documentTypeList('partner')
                    .title('All partners & sponsors')
                    .defaultOrdering(PARTNER_ORDERING),
                ),
            ]),
        ),
      S.listItem()
        .title('Scholarships')
        .child(
          S.documentTypeList('scholarship')
            .title('Scholarships')
            .defaultOrdering([
              {field: 'sortOrder', direction: 'asc'},
              {field: 'organizationName', direction: 'asc'},
            ]),
        ),
      S.listItem()
        .title('Job Board')
        .child(
          S.documentTypeList('jobListing')
            .title('Job Board')
            .defaultOrdering([
              {field: 'sortOrder', direction: 'asc'},
              {field: 'name', direction: 'asc'},
            ]),
        ),
    ])
}
