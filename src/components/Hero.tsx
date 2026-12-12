import React, { useState } from 'react'
import { ArrowRight, Download, MapPin, ShieldCheck, Mail } from 'lucide-react'
import { PROFILE } from '../data/profile'

export const Hero: React.FC = () => {
  const [hasPortrait, setHasPortrait] = useState(Boolean(PROFILE.portraitImageUrl))

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#1E2D3D] pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Primary Narrative Column */}
          <div className="min-w-0 lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.12em] text-sky-400 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PROFILE.location}
              </span>
              <span className="text-slate-600">/</span>
              <span className="inline-flex items-center gap-1.5 text-amber-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {PROFILE.workRights.shortBadge}
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.03em] text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {PROFILE.fullName}
              <span className="ml-3 align-middle font-mono text-base font-semibold tracking-normal text-amber-400 sm:text-lg">
                {PROFILE.credentialsSuffix}
              </span>
            </h1>

            <p className="mt-4 max-w-3xl font-display text-lg font-medium leading-snug tracking-[-0.01em] text-sky-100/90 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-2xl text-[0.97rem] leading-relaxed text-slate-300">
              {PROFILE.subheadline}
            </p>

            {/* Target Roles Bar */}
            <div className="mt-6">
              <div className="mb-2 font-mono text-[11px] tracking-[0.12em] text-slate-500 uppercase">
                Target Australian Roles
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded border border-[#24374B] bg-[#0F1722] px-3 py-1.5 font-mono text-xs font-medium text-slate-200"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                id="hero-cta-projects"
                href="#projects"
                className="inline-flex items-center gap-2 rounded bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Explore 6 Case Studies
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                id="hero-cta-resume"
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded border border-sky-400/40 bg-[#0F1A26] px-5 py-3 text-sm font-medium text-sky-200 transition-colors hover:border-sky-400 hover:bg-[#142334]"
              >
                <Download className="h-4 w-4 text-sky-400" />
                Download Resume PDF
              </a>
              <a
                id="hero-cta-contact"
                href="#contact"
                className="inline-flex items-center gap-2 rounded border border-[#24374B] bg-[#0F1722] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                Contact
              </a>
              <a
                id="hero-cta-linkedin"
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-[46px] w-[46px] items-center justify-center rounded border border-[#24374B] bg-[#0F1722] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Architectural Profile & Titleblock Card (auto-loads portraitImageUrl if set) */}
          <div className="min-w-0 lg:col-span-4">
            <div className="cad-panel overflow-hidden rounded-md">
              {/* Top CAD Title Strip */}
              <div className="flex items-center justify-between border-b border-[#1E2D3D] bg-[#0B121B] px-4 py-2.5 font-mono text-[10px] tracking-[0.12em] text-slate-400 uppercase">
                <span>SHEET A-00 // PROFILE</span>
                <span className="text-sky-400">SYD 33.87°S 151.21°E</span>
              </div>

              {/* Portrait Frame / Architectural Fallback */}
              <div className="cad-viewport relative aspect-[7/8] max-h-[370px] w-full overflow-hidden border-b border-[#1E2D3D]">
                {hasPortrait && PROFILE.portraitImageUrl ? (
                  <>
                    <img
                      src={PROFILE.portraitImageUrl}
                      alt={`${PROFILE.fullName} — Construction Project Coordinator & Civil Engineer`}
                      onError={() => setHasPortrait(false)}
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B121B]/85 via-transparent to-[#0B121B]/15" />
                    <span className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-sky-400/70" />
                    <span className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-sky-400/70" />
                    <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-sky-400/70" />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-sky-400/70" />
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
                    <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-sky-400/60" />
                    <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-sky-400/60" />
                    <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-sky-400/60" />
                    <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-sky-400/60" />

                    {/* Architectural Elevation Monogram SVG */}
                    <svg viewBox="0 0 220 140" className="h-32 w-48" aria-hidden="true">
                      <line x1="16" y1="114" x2="204" y2="114" stroke="#283C52" strokeWidth="1" />
                      <line x1="16" y1="24" x2="204" y2="24" stroke="#1E2D3D" strokeDasharray="3 3" />
                      {/* Stylized Structural Silhouette */}
                      <rect x="44" y="42" width="46" height="72" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" strokeWidth="1.2" />
                      <rect x="90" y="28" width="54" height="86" fill="rgba(15,23,34,0.85)" stroke="#38BDF8" strokeWidth="1.4" />
                      <rect x="144" y="58" width="34" height="56" fill="rgba(245,158,11,0.1)" stroke="#F59E0B" strokeWidth="1.2" />
                      <line x1="90" y1="50" x2="144" y2="50" stroke="#1E2D3D" />
                      <line x1="90" y1="72" x2="144" y2="72" stroke="#1E2D3D" />
                      <line x1="90" y1="94" x2="144" y2="94" stroke="#1E2D3D" />
                      <text x="117" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="22" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
                        VV
                      </text>
                      <text x="110" y="130" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
                        MCPM &amp; PROPERTY DEV · B.TECH CIVIL
                      </text>
                    </svg>
                  </div>
                )}
              </div>

              {/* Structured Recruiter Titleblock Specs */}
              <div className="divide-y divide-[#1A2636] text-xs">
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">Work Rights</span>
                  <span className="font-medium text-amber-300">Subclass 485 (Full-Time to 2030)</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">Current Role</span>
                  <span className="font-medium text-slate-200">Project Coordinator, Sydney</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">Education</span>
                  <span className="font-medium text-slate-200">UNSW Sydney · 79.75 WAM</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">Direct Phone</span>
                  <a href={`tel:${PROFILE.phoneHref}`} className="font-mono text-sky-300 hover:underline">
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Quantified Highlight Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.heroMetrics.map((m) => (
            <div key={m.label} className="cad-panel rounded p-4 sm:p-5">
              <div
                className={`font-display text-2xl font-bold tracking-tight sm:text-3xl ${
                  m.accent === 'amber' ? 'text-amber-400' : 'text-sky-400'
                }`}
              >
                {m.value}
              </div>
              <div className="mt-1 font-mono text-[11px] tracking-wide text-slate-400 uppercase">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
