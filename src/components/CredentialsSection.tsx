import React from 'react'
import { Award, CheckCircle2, GraduationCap } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { SectionHeader } from './SectionHeader'

export const CredentialsSection: React.FC = () => (
  <section id="credentials" className="border-b border-[#1E2D3D] py-16 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        index="01"
        kicker="CREDENTIALS & TOOLKIT"
        title="Australian Site-Ready Qualifications & Academic Rigour"
        description="Verified credentials across project management, site safety, engineering fundamentals, and construction controls software."
      />

      {/* Row 1: Licences, Certifications & Visa Rights */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROFILE.certifications.map((cert) => (
          <div key={cert.name} className="cad-panel flex flex-col justify-between rounded p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <Award className={`h-4 w-4 ${cert.highlight ? 'text-amber-400' : 'text-sky-400'}`} />
                <span
                  className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${
                    cert.highlight ? 'text-amber-400' : 'text-sky-400'
                  }`}
                >
                  {cert.detail}
                </span>
              </div>
              <h3 className="text-sm font-semibold leading-snug text-slate-100">{cert.name}</h3>
            </div>
            <p className="mt-3 border-t border-[#1A2636] pt-2.5 font-mono text-[11px] text-slate-400">
              {cert.issuer}
            </p>
          </div>
        ))}
      </div>

      {/* Row 2: Education + UNSW 5 High Distinctions */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {PROFILE.education.map((edu, idx) => (
          <div
            key={edu.degree}
            className={`cad-panel rounded p-6 ${idx === 0 ? 'lg:col-span-8' : 'lg:col-span-4 flex flex-col justify-between'}`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-sky-400 uppercase">
                  <GraduationCap className="h-4 w-4" />
                  {edu.location}
                </span>
                <span className="font-mono text-xs text-slate-400">{edu.period}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-50 sm:text-xl">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-sky-300">{edu.institution}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{edu.highlight}</p>
            </div>

            {edu.distinctions && (
              <div className="mt-6 border-t border-[#1E2D3D] pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                    5 High Distinctions (HD · 85–90%)
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">WAM 79.75 / 100</span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {edu.distinctions.map((d) => (
                    <div
                      key={d.code}
                      className="flex items-center justify-between gap-3 rounded border border-[#1E2D3D] bg-[#0B121B] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-sky-400">{d.code}</div>
                        <div className="truncate text-xs font-medium text-slate-200">{d.course}</div>
                      </div>
                      <span className="shrink-0 rounded bg-amber-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-amber-300">
                        {d.mark} {d.grade}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Row 3: Categorised Technical Skills & Software Matrix */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {PROFILE.skillGroups.map((group) => (
          <div key={group.code} className="cad-panel rounded p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#1E2D3D] pb-3">
              <h3 className="text-base font-semibold text-slate-100">{group.title}</h3>
              <span className="font-mono text-[10px] tracking-wider text-sky-400">{group.code}</span>
            </div>
            <ul className="space-y-2.5">
              {group.skills.map((skill) => (
                <li key={skill} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/80" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)
