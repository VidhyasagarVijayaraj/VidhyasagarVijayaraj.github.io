import React, { useEffect, useState } from 'react'
import { CheckCircle2, Download, FileSpreadsheet, FileText, Film, X, ZoomIn } from 'lucide-react'
import type { CaseStudy, CaseStudyMedia } from '../data/projects'
import { BlueprintDiagram } from './BlueprintDiagrams'

interface CaseStudyModalProps {
  study: CaseStudy
  onClose: () => void
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ study, onClose }) => {
  const [lightboxImg, setLightboxImg] = useState<CaseStudyMedia | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImg) setLightboxImg(null)
        else onClose()
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxImg, onClose])

  return (
    <div
      id="case-study-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-study-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-4 w-full max-w-5xl overflow-hidden rounded-md border border-[#2C4159] bg-[#0B1117] shadow-2xl"
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#1E2D3D] bg-[#0B1117]/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-sky-400 uppercase">
              <span>{study.code}</span>
              <span className="text-slate-600">/</span>
              <span className="text-amber-400">{study.category}</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400">{study.period}</span>
            </div>
            <h2
              id="modal-study-title"
              className="mt-1 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl"
            >
              {study.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
              {study.role} · {study.context}
            </p>
          </div>

          <button
            id="close-case-study-modal"
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-[#24374B] bg-[#0F1722] text-slate-300 transition-colors hover:border-sky-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="space-y-8 p-5 sm:p-8">
          {/* 4-Column Metrics */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {study.metrics.map((m, idx) => (
              <div
                key={m.label}
                className="rounded border border-[#1E2D3D] bg-[#0F1722] p-3.5"
              >
                <div
                  className={`font-display text-lg font-bold sm:text-xl ${
                    idx === 0 ? 'text-amber-400' : 'text-sky-400'
                  }`}
                >
                  {m.value}
                </div>
                <div className="mt-0.5 font-mono text-[10px] tracking-wide text-slate-400 uppercase">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Primary Blueprint Technical Diagram */}
          <BlueprintDiagram type={study.diagramType} />

          {/* Embedded 4D BIM Simulation Video (if present) */}
          {study.video && (
            <div className="overflow-hidden rounded border border-[#1E2D3D] bg-[#0F1722]">
              <div className="flex items-center justify-between border-b border-[#1E2D3D] px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                  <Film className="h-3.5 w-3.5" />
                  4D BIM Construction Sequence Playback
                </span>
                <span className="font-mono text-[10px] text-slate-400">MP4 · NAVISWORKS + MS PROJECT</span>
              </div>
              <div className="bg-black">
                <video
                  id="bim-4d-video-player"
                  controls
                  playsInline
                  preload="metadata"
                  poster={study.gallery?.[0]?.src}
                  className="mx-auto max-h-[420px] w-full object-contain"
                >
                  <source src={study.video.src} type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
              <p className="border-t border-[#1E2D3D] px-4 py-2.5 text-xs text-slate-400">
                {study.video.caption}
              </p>
            </div>
          )}

          {/* Extracted Visual Gallery (3D–7D BIM renders & charts) */}
          {study.gallery && study.gallery.length > 0 && (
            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold tracking-[0.12em] text-sky-400 uppercase">
                Deliverable Visual Gallery (Click to Enlarge)
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {study.gallery.map((item) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setLightboxImg(item)}
                    className="group cursor-pointer overflow-hidden rounded border border-[#1E2D3D] bg-[#0F1722] text-left transition-colors hover:border-sky-400/60"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 rounded bg-[#090E14]/85 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-sky-300">
                        {item.tag}
                      </span>
                      <span className="absolute right-2 bottom-2 rounded bg-[#090E14]/80 p-1 text-slate-200 opacity-0 transition-opacity group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="p-3 text-xs leading-relaxed text-slate-300">{item.caption}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Problem / Approach / Outcome Sections */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="mb-2 font-mono text-xs font-semibold tracking-[0.12em] text-amber-400 uppercase">
                  01 // Problem &amp; Context
                </h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                  {study.problem}
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-mono text-xs font-semibold tracking-[0.12em] text-sky-400 uppercase">
                  02 // Engineering &amp; Project Controls Approach
                </h3>
                <ul className="space-y-3">
                  {study.approach.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                      <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-sky-400">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded border border-[#1E2D3D] bg-[#0F1722] p-5">
                <h3 className="mb-3 font-mono text-xs font-semibold tracking-[0.12em] text-amber-400 uppercase">
                  03 // Quantified Outcomes
                </h3>
                <ul className="space-y-3">
                  {study.outcomes.map((o, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Downloadable Artifacts */}
              <div className="rounded border border-[#24374B] bg-[#0F1926] p-5">
                <h3 className="mb-3 font-mono text-xs font-semibold tracking-[0.12em] text-sky-400 uppercase">
                  Curated Downloads (Sanitised)
                </h3>
                <div className="space-y-2.5">
                  {study.downloads.map((dl) => (
                    <a
                      key={dl.href}
                      href={dl.href}
                      download={dl.filename}
                      className="flex items-start justify-between gap-3 rounded border border-[#1E2D3D] bg-[#0B121B] p-3 transition-colors hover:border-amber-400/70"
                    >
                      <div className="flex items-start gap-2.5">
                        {dl.fileType === 'XLSX' ? (
                          <FileSpreadsheet className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        ) : (
                          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                        )}
                        <div>
                          <div className="text-xs font-semibold text-slate-100">{dl.label}</div>
                          <div className="mt-0.5 text-[11px] leading-snug text-slate-400">
                            {dl.note}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded bg-amber-500/15 px-2 py-1 font-mono text-[10px] font-semibold text-amber-300">
                        <Download className="h-3 w-3" />
                        {dl.fileType}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Structured Data Table */}
          {study.dataTable && (
            <div className="overflow-hidden rounded border border-[#1E2D3D] bg-[#0F1722]">
              <div className="border-b border-[#1E2D3D] bg-[#0B121B] px-4 py-3 font-mono text-xs font-semibold tracking-wider text-sky-300 uppercase">
                {study.dataTable.title}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#1E2D3D] bg-[#0D1520]">
                      {study.dataTable.headers.map((h) => (
                        <th
                          key={h}
                          className="px-4 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A2636]">
                    {study.dataTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#14202F]/60">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${
                              cIdx === 0
                                ? 'font-mono text-xs font-semibold text-sky-300'
                                : 'text-slate-300'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Lightbox Overlay */}
      {lightboxImg && (
        <div
          onClick={(e) => {
            e.stopPropagation()
            setLightboxImg(null)
          }}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/92 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded border border-[#2C4159] bg-[#0B1117]"
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded bg-black/75 text-white hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption}
              className="max-h-[80vh] w-full object-contain bg-black"
            />
            <div className="border-t border-[#1E2D3D] px-4 py-3 text-xs text-slate-300">
              <span className="mr-2 font-mono font-semibold text-sky-400">[{lightboxImg.tag}]</span>
              {lightboxImg.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
