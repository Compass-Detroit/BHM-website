import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import CTAButton from '@/components/ui/CTAButton'
import HeroTechHistoryBg from '@/assets/images/hero-tech-history.webp'
import bhmLogo from '@/assets/images/bhm-logo-2027.webp'
import { FaGamepad, FaMicrophone, FaTicket } from 'react-icons/fa6'
import { EVENT } from '@/data/event'

const HeroQuizModal = lazy(() => import('@/components/hero/HeroQuizModal'))

function LandingSection() {
  const [isQuizOpen, setIsQuizOpen] = useState(false)
  const [seenIds, setSeenIds] = useState([])
  const quizTriggerRef = useRef(null)

  const handleOpenQuiz = useCallback(() => {
    setIsQuizOpen(true)
  }, [])

  const handleCloseQuiz = useCallback(() => {
    setIsQuizOpen(false)
    requestAnimationFrame(() => {
      quizTriggerRef.current?.focus()
    })
  }, [])

  return (
    <section
      id="landing"
      className="relative mt-16 overflow-hidden bg-bhm-black-950"
    >
      <div
        className="hero-backdrop-drift pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
        style={{ backgroundImage: `url(${HeroTechHistoryBg})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bhm-black-950/65 via-bhm-black-950/35 to-bhm-black-950/75"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col lg:flex-row">
        <div className="relative z-10 my-12 flex w-full items-center justify-center px-4 xs:mt-28 sm:p-12 lg:my-0 lg:w-1/2 lg:border-r-4 lg:border-dotted lg:border-bhm-gold-200/50">
          <img
            src={bhmLogo}
            alt={`5th Annual Detroit Black History Month ${EVENT.year} Innovation Summit logo`}
            width={1135}
            height={239}
            className="h-auto w-full max-w-full"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className="relative z-10 flex w-full flex-col justify-between bg-bhm-black-950/75 backdrop-blur-[2px] lg:w-1/2">
          <div className="flex grow flex-col items-center justify-center space-y-6 px-6 py-12 opacity-100 sm:px-12 lg:mt-6 lg:p-14">
            <h2 className="font-montserrat text-4xl font-bold text-bhm-gold-200 sm:text-5xl">
              <time dateTime={EVENT.isoDate}>{EVENT.date}</time>
            </h2>

            <p className="text-base leading-relaxed text-bhm-gold-50">
              Compass x NSBE Detroit in partnership with SHPE Detroit, GDG
              Detroit, Women Techmakers, DevOps Detroit, Detroit Hacker House,
              Automation Workz, CCS, and IBM are hosting a day of learning,
              building, connecting, and celebrating Detroit&apos;s tech
              ecosystem.
            </p>
            <p className="text-base leading-relaxed text-bhm-gold-50">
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

            <div className="flex flex-col items-center pt-2 text-center">
              <button
                ref={quizTriggerRef}
                type="button"
                onClick={handleOpenQuiz}
                className="inline-flex items-center gap-3 rounded-full border-2 border-bhm-gold-300/80 bg-bhm-black-950/90 px-6 py-3 text-sm font-semibold tracking-wide text-bhm-gold-100 shadow-lg transition-all hover:-translate-y-0.5 hover:border-primary-400 hover:bg-bhm-gold-950 hover:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-bhm-black-950 sm:text-base"
              >
                <FaGamepad
                  className="size-5 text-primary-400"
                  aria-hidden="true"
                />
                <span>Who Built the Tech? Play the Quiz</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {isQuizOpen && (
        <Suspense fallback={null}>
          <HeroQuizModal
            onClose={handleCloseQuiz}
            initialSeenIds={seenIds}
            onSeenIdsChange={setSeenIds}
          />
        </Suspense>
      )}
    </section>
  )
}

export default LandingSection
