import { FaMapPin, FaClock } from 'react-icons/fa6'
import SectionSkipLink from '@/components/ui/SectionSkipLink'
import { EVENT } from '@/data/event'

function LocationSection() {
  const { venue } = EVENT

  return (
    <section
      id="location"
      className="relative flex h-auto items-center justify-center bg-bhm-neutral-100 py-16 text-black md:py-28 dark:bg-bhm-neutral-700 dark:text-white"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center">
          <div className="mx-2 flex size-11 shrink-0 items-center justify-center rounded-full bg-yellow-500">
            <FaClock
              className="size-6 shrink-0 text-white"
              aria-hidden="true"
            />
          </div>
          <h2
            id="location-heading"
            className="font-montserrat text-4xl font-bold text-bhm-neutral-900 lg:text-[2.75rem] lg:leading-tight dark:text-bhm-neutral-50"
          >
            When & Where
          </h2>
        </div>
        <time
          dateTime={EVENT.isoDate}
          className="block pb-16 text-center text-xl font-semibold"
        >
          {EVENT.date}
        </time>

        <div className="flex w-full flex-col items-center lg:flex-row lg:items-start lg:space-x-6">
          <div className="mb-8 flex flex-col items-center text-center lg:mb-0 lg:w-1/2 lg:items-start lg:text-left">
            <div className="mb-4 flex items-center">
              <div className="mx-2 flex size-11 shrink-0 items-center justify-center rounded-full bg-yellow-500">
                <FaMapPin
                  className="size-6 shrink-0 text-white"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-3xl font-semibold">{venue.name}</h3>
            </div>
            <p className="text-lg font-semibold lg:ml-16">{venue.room}</p>
            <address className="mt-1 not-italic lg:ml-16">
              {venue.address}
            </address>
            <a
              href={venue.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="my-4 inline-flex w-fit items-center whitespace-nowrap rounded bg-bhm-gold-300 px-8 py-5 font-bold text-bhm-neutral-950 shadow-xl transition delay-75 duration-100 ease-in-out hover:-translate-y-1 hover:scale-110 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-focus-ring focus:ring-offset-2 lg:ml-16"
              aria-label={`Get directions to ${venue.name} (opens in new tab)`}
            >
              GET DIRECTIONS
            </a>
            <p className="mt-4 font-semibold lg:ml-16">
              Parking details coming soon.
            </p>
            <div className="relative">
              <SectionSkipLink href="#schedule">
                Skip location section
              </SectionSkipLink>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="rounded-2xl border-4 border-blue-500 bg-white p-1">
              <iframe
                title={`Map showing ${venue.name}`}
                className="aspect-[4/3] w-full rounded-xl border-4 border-white"
                src={venue.mapEmbedUrl}
                allowFullScreen
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationSection
