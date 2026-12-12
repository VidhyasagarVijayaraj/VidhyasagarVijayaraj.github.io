import React, { useState } from 'react'
import { ArrowUpRight, Download, Play } from 'lucide-react'
import {
  CASE_STUDIES,
  PROJECT_CATEGORIES,
  type CaseStudy,
  type ProjectCategory,
} from '../data/projects'
import { BlueprintDiagram } from './BlueprintDiagrams'
import { SectionHeader } from './SectionHeader'
import { CaseStudyModal } from './CaseStudyModal'

export const CaseStudiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All')
  const [selected, setSelected] = useState<CaseStudy | null>(null)

  const filtered =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="border-b border-[#1E2D3D] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          kicker="FLAGSHIP PORTFOLIO"
          title="6 Visual Case Studies — Problem, Approach & Proof"
          description="Curated across project controls, AUD 35M delivery, mega-infrastructure planning, 3D–7D BIM, property feasibility, and construction research. Click any sheet for full deliverables and downloads."
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter case studies by discipline"
          className="mb-8 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                id={`filter-cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-sky-400 bg-sky-400/15 text-sky-200'
                    : 'border-[#1E2D3D] bg-[#0F1722] text-slate-400 hover:border-[#2C4159] hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Case Study Cards Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((study) => (
            <article
              key={study.id}
              className="cad-panel-interactive group flex flex-col overflow-hidden rounded-md"
            >
              {/* Top Visual Viewport: Real 3D Render for BIM, Bespoke CAD Diagram for others */}
              <div
                onClick={() => setSelected(study)}
                className="relative cursor-pointer overflow-hidden"
              >
                {study.id === 'bim-3d-7d-informatics' && study.gallery?.[0] ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#1E2D3D] bg-[#0B121B]">
                    <img
                      src={study.gallery[0].src}
                      alt={study.gallery[0].caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090E14]/90 via-[#090E14]/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded bg-[#090E14]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-300 backdrop-blur-sm">
                        3D REVIT · 4D VIDEO · 5D COSTX · 7D CARBON
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded bg-amber-500 px-2.5 py-1 font-mono text-[10px] font-bold text-slate-950">
                      <Play className="h-3 w-3 fill-current" />
                      4D SIMULATION INCLUDED
                    </div>
                  </div>
                ) : (
                  <BlueprintDiagram type={study.diagramType} compact />
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-400">
                      {study.code}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{study.period}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold tracking-tight text-slate-50 transition-colors group-hover:text-sky-200">
                    <button
                      id={`open-study-${study.id}`}
                      type="button"
                      onClick={() => setSelected(study)}
                      className="cursor-pointer text-left focus:outline-none"
                    >
                      {study.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{study.summary}</p>

                  {/* Standout Metric Bar */}
                  <div className="mt-4 flex items-center justify-between rounded border border-[#1E2D3D] bg-[#0B121B] px-3.5 py-2.5">
                    <span className="font-mono text-[11px] tracking-wide text-slate-400 uppercase">
                      {study.featuredLabel}
                    </span>
                    <span className="font-mono text-sm font-bold text-amber-400">
                      {study.featuredMetric}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#1E2D3D] bg-[#101926] px-2 py-0.5 font-mono text-[10.5px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Row */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E2D3D] pt-4">
                  <button
                    id={`btn-view-study-${study.id}`}
                    type="button"
                    onClick={() => setSelected(study)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200"
                  >
                    Open Full Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  {study.downloads[0] && (
                    <a
                      href={study.downloads[0].href}
                      download={study.downloads[0].filename}
                      className="inline-flex items-center gap-1.5 rounded border border-[#24374B] bg-[#0B121B] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-amber-400/60 hover:text-amber-300"
                    >
                      <Download className="h-3.5 w-3.5 text-amber-400" />
                      {study.downloads[0].fileType}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <CaseStudyModal study={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
