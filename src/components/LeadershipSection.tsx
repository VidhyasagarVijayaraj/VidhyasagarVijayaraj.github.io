import React from 'react'
import { Users, ShieldCheck } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { SectionHeader } from './SectionHeader'

export const LeadershipSection: React.FC = () => (
  <section id="leadership" className="border-b border-[#1E2D3D] py-16 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        index="05"
        kicker="LEADERSHIP & COMMUNITY"
        title="Professional Engagement, Stewardship & References"
        description="Active contribution across Sydney’s project management community alongside proven large-team leadership."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {PROFILE.leadership.map((item) => (
          <div key={item.organisation} className="cad-panel flex flex-col justify-between rounded-md p-6">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <Users className="h-4 w-4 text-sky-400" />
                <span className="font-mono text-[11px] text-slate-400">{item.period}</span>
              </div>
              <h3 className="text-base font-bold text-slate-50">{item.role}</h3>
              <p className="mt-1 text-sm font-medium text-sky-300">{item.organisation}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.impact}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Professional References */}
      <div className="mt-8 rounded-md border border-[#1E2D3D] bg-[#0D1520] p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2D3D] pb-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-400 uppercase">
            <ShieldCheck className="h-4 w-4" />
            Professional References
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            DIRECT CONTACT DETAILS PROVIDED UPON INTERVIEW REQUEST
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PROFILE.references.map((ref) => (
            <div
              key={ref.name}
              className="rounded border border-[#1E2D3D] bg-[#0B1117] p-4"
            >
              <div className="text-base font-semibold text-slate-100">{ref.name}</div>
              <div className="mt-0.5 text-sm text-sky-300">
                {ref.title} · {ref.organisation}
              </div>
              <div className="mt-2 font-mono text-[11px] text-slate-400">{ref.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)
