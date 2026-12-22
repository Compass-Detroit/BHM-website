import CTAButton from '@/components/ui/CTAButton'
import BHM2026BGImage from '@/assets/images/bhm2026.webp'
import bhmLogo from '@/assets/images/bhmLogo.svg'
import { FaMicrophone, FaTicket } from 'react-icons/fa6'
import { EVENT } from '@/data/event'

function LandingSection() {
  return (
    <section id="landing" className="relative mt-16 bg-bhm-neutral-950">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: `url(${BHM2026BGImage})` }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col lg:flex-row">
        <div className="relative z-10 my-12 flex w-full items-center justify-center px-4 xs:mt-28 sm:p-12 lg:my-0 lg:w-1/2 lg:border-r-4 lg:border-dotted lg:border-bhm-gold-200/50">
          <img
            src={bhmLogo}
            alt={`Black History Month ${EVENT.year} logo`}
            className="h-auto w-full max-w-full"
            loading="eager"
          />
        </div>

        <div className="relative z-10 flex w-full flex-col justify-between bg-bhm-black-950/70 lg:w-1/2">
          <div className="flex grow flex-col items-center justify-center space-y-8 px-16 py-20 opacity-100 lg:mt-14">
            <h2 className="font-biorhyme text-5xl text-bhm-gold-200 ">
              <time dateTime={EVENT.isoDate}>{EVENT.date}</time>
            </h2>

            <p className="prose-2xl text-bhm-gold-50">
              Compass x NSBE Detroit in partnership with SHPE Detroit, GDG
              Detroit, Women Techmakers, DevOps Detroit, Detroit Hacker House,
              Automation Workz, CCS, and IBM are hosting a day of learning,
              building, connecting, and celebrating Detroit&apos;s tech
              ecosystem.
            </p>
            <p className="prose-2xl text-bhm-gold-50">
              Whether you&apos;re a seasoned professional, an ambitious
              innovator, a learner, a leader, or a creative, this is your chance
              to immerse yourself in Detroit&apos;s renaissance and invest in
              the city&apos;s growing tech ecosystem.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">
              <CTAButton
                href={EVENT.ticketsUrl}
                label="GET TICKETS"
                icon={<FaTicket />}
                ariaLabel={`Get Tickets for BHM Innovation Summit ${EVENT.year}`}
              />
              <CTAButton
                href={EVENT.speakersUrl}
                label="CALL FOR SPEAKERS"
                icon={<FaMicrophone />}
                ariaLabel={`Call for Speakers — apply to speak at BHM Innovation Summit ${EVENT.year}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingSection
