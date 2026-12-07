import { PageLayout } from '@/layouts/PageLayout'
import TeamSection from '@/layouts/TeamSection'
import LandingSection from '@/layouts/LandingSection'
import LocationSection from '@/layouts/LocationSection'
import MembersSection from '@/layouts/MembersSection'
import PartnersSection from '@/layouts/PartnersSection'
import JobBoardSection from '@/layouts/JobBoardSection'
import SessionsSection from '@/layouts/SessionsSection'
import SpeakersSection from '@/layouts/SpeakersSection'
import AttendeeSection from '@/layouts/AttendeeSection'
import ScholarshipsSection from '@/layouts/ScholarshipsSection'

import { EVENT } from '@/data/event'
import { partnersData } from '@/data/2026/partners'
import {
  scholarshipOrganizations,
  scholarshipWinners,
} from '@/data/2026/scholarships'
import { SpeakersData as Speakers2026 } from '@/data/2026/speakers'
import { teamData } from '@/data/2026/team'

function Home() {
  return (
    <PageLayout>
      <h1 id="main-heading" className="sr-only">
        Compass Detroit {EVENT.year}
      </h1>
      <LandingSection />
      <AttendeeSection />
      <LocationSection />
      <SessionsSection
        year={EVENT.programYear}
        speakersData={Speakers2026}
        tracks={[
          'Build with AI',
          'Level Up',
          'Leadership',
          'Breakout Sessions',
          'Innovation',
          'AI Foundations',
          'Careers',
        ]}
      />

      <SpeakersSection year={EVENT.programYear} speakersData={Speakers2026} />

      <MembersSection />

      <JobBoardSection year={EVENT.programYear} />

      <PartnersSection year={EVENT.programYear} partnersData={partnersData} />

      <ScholarshipsSection
        winners={scholarshipWinners}
        organizations={scholarshipOrganizations}
      />

      <TeamSection year={EVENT.programYear} teamData={teamData} />
    </PageLayout>
  )
}

export default Home
