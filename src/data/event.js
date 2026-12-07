const VENUE_QUERY =
  'Hollywood+Casino+Hotel+at+Greektown,+555+E+Lafayette+St,+Detroit,+MI+48226'

export const EVENT = {
  year: 2027,
  // Year of the sessions, speakers, partners and team currently shown
  programYear: 2026,
  date: 'Saturday, February 27, 2027',
  isoDate: '2027-02-27',
  venue: {
    name: 'Hollywood Casino Hotel at Greektown',
    room: 'Conference Center',
    address: '555 E. Lafayette St, Detroit, MI 48226',
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${VENUE_QUERY}`,
    mapEmbedUrl: `https://maps.google.com/maps?q=${VENUE_QUERY}&z=16&output=embed`,
  },
  ticketsUrl: 'https://bit.ly/bhmsummit27',
  speakersUrl: 'https://bit.ly/compass-speakers-27',
}
