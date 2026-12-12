import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { CredentialsSection } from './components/CredentialsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { CaseStudiesSection } from './components/CaseStudiesSection'
import { InsightsSection } from './components/InsightsSection'
import { LeadershipSection } from './components/LeadershipSection'
import { ContactSection } from './components/ContactSection'
import { PROFILE } from './data/profile'

export function App() {
  return (
    <div className="blueprint-backdrop min-h-screen overflow-x-clip text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <CredentialsSection />
        <ExperienceSection />
        <CaseStudiesSection />
        <InsightsSection />
        <LeadershipSection />
        <ContactSection />
      </main>

      <footer className="border-t border-[#1E2D3D] bg-[#070B10] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="font-display text-sm font-semibold text-slate-200">
              {PROFILE.fullName}, {PROFILE.credentialsSuffix}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-slate-500">
              {PROFILE.location} · Master of Construction Project Management &amp; Property Development (UNSW Sydney)
            </div>
          </div>
          <div className="font-mono text-[11px] text-slate-500">
            SUBCLASS 485 UNRESTRICTED WORK RIGHTS UNTIL 2030 · REV 2026.12
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
