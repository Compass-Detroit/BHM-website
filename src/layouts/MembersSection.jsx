import CTAButton from '@/components/ui/CTAButton'
import { FaEnvelope } from 'react-icons/fa6'

const MembersSection = () => {
  return (
    <section
      id="membership"
      className="bg-bhm-gold-100 p-8 pb-24 pt-16 sm:px-10 md:px-14 lg:px-16"
    >
      <div className="flex w-full justify-center pt-0">
        <h2 className="my-4 w-full text-center font-montserrat text-4xl font-bold text-bhm-neutral-900 lg:text-[2.75rem] lg:leading-tight">
          Membership
        </h2>
      </div>

      <div className="mx-auto max-w-4xl">
        <p className="prose mt-6  text-lg leading-8 text-gray-600 [text-wrap:pretty]">
          Join Compass Detroit and connect with STEAM learners and professionals
          across the region. Membership is free and open to anyone who wants to
          learn, share, and grow with the community.
        </p>

        <div className="mt-6 grid w-full grid-cols-1 gap-8 md:grid-cols-3">
          {/* Left column — 2/3 width on desktop: Why Join + bullet points */}
          <div className="min-w-0 md:col-span-2">
            <h3 className="mb-4 font-montserrat text-4xl font-bold text-gray-900">
              Why join?
            </h3>

            <ul className="list-inside list-disc space-y-2 text-base leading-relaxed text-gray-700">
              <li>
                Access to innovation summits, talks, workshops, and networking
              </li>
              <li>Connect with local tech leaders and peers</li>
              <li>
                Early access to event registration and volunteer opportunities
              </li>
              <li>
                Stay in the loop on Compass Detroit news and community updates
              </li>
            </ul>
          </div>

          {/* Right column — 1/3 width on desktop: Ready to join + CTA */}
          <div className="flex min-w-0 flex-col gap-4 md:col-span-1">
            <p className="text-lg font-semibold text-gray-800">
              Ready to join?
            </p>
            <CTAButton
              href="https://bit.ly/compass2026"
              label="Become a Member"
              ariaLabel="Become a Member of Compass Detroit (opens in new tab)"
              className="text-xl font-semibold text-bhm-neutral-900"
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              icon={<FaEnvelope />}
              iconPosition="left"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default MembersSection
