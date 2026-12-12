import React from 'react'
import { Building2, Calendar, MapPin } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { SectionHeader } from './SectionHeader'

export const ExperienceSection: React.FC = () => (
  <section id="experience" className="border-b border-[#1E2D3D] py-16 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        index="02"
        kicker="INDUSTRY EXPERIENCE"
        title="On-Site Engineering & Australian Project Coordination"
        description="Hands-on experience across live residential construction sites in Sydney and AUD 35M multi-residential civil and structural delivery."
      />

      <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:left-4 before:hidden before:w-px before:bg-[#1E2D3D] md:pl-12 md:before:block">
        {PROFILE.experience.map((exp, idx) => (
          <article key={exp.id} className="cad-panel relative rounded-md p-6 sm:p-8">
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className={`absolute top-8 -left-[3.35rem] hidden h-3.5 w-3.5 rounded-full border-2 md:block ${
                idx === 0
                  ? 'border-amber-400 bg-[#090E14]'
                  : 'border-sky-400 bg-[#090E14]'
              }`}
            />

            <div className="flex flex-col justify-between gap-4 border-b border-[#1E2D3D] pb-5 lg:flex-row lg:items-start">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                      idx === 0
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-sky-500/15 text-sky-300'
                    }`}
                  >
                    {exp.badge}
                  </span>
                  {exp.projectScale && (
                    <span className="font-mono text-xs text-slate-400">{exp.projectScale}</span>
                  )}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                  {exp.role}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-sky-300">
                    <Building2 className="h-4 w-4" />
                    {exp.organisation}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 rounded border border-[#1E2D3D] bg-[#0B121B] px-3.5 py-2 font-mono text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-sky-400" />
                {exp.period}
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-[0.96rem]">
              {exp.summary}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {exp.highlights.map((h) => (
                <div key={h.label} className="rounded border border-[#1A2838] bg-[#0B121B] p-4">
                  <h4 className="font-mono text-xs font-semibold tracking-wide text-sky-300 uppercase">
                    {h.label}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{h.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2 pt-1">
              {exp.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded border border-[#223346] bg-[#101A26] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)
