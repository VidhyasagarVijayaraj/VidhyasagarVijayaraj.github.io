import React, { useEffect, useState } from 'react'
import { ArrowUpRight, BookOpen, CheckCircle2, Clock, Download, X } from 'lucide-react'
import { INSIGHTS, type InsightArticle } from '../data/insights'
import { SectionHeader } from './SectionHeader'

export const InsightsSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null)

  useEffect(() => {
    if (!activeArticle) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeArticle])

  return (
    <section id="insights" className="border-b border-[#1E2D3D] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          kicker="INSIGHTS & TECHNICAL NOTES"
          title="Field Notes on Project Controls, Smart Contracts & Digital Delivery"
          description="Practical essays adapted directly from my Sydney residential placement, Master’s research thesis, and UNSW BIM engineering work."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {INSIGHTS.map((article) => (
            <article
              key={article.id}
              className="cad-panel-interactive flex flex-col justify-between rounded-md p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-wider uppercase">
                  <span className="font-semibold text-sky-400">{article.code}</span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-50">
                  <button
                    id={`open-article-${article.id}`}
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="cursor-pointer text-left transition-colors hover:text-sky-200 focus:outline-none"
                  >
                    {article.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{article.excerpt}</p>
              </div>

              <div className="mt-6 border-t border-[#1E2D3D] pt-4">
                <div className="mb-3 font-mono text-[10.5px] text-slate-500">
                  {article.date} · {article.sourceTag}
                </div>
                <button
                  id={`btn-read-${article.id}`}
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
                >
                  <BookOpen className="h-4 w-4" />
                  Read Technical Note
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          id="article-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-6 w-full max-w-3xl overflow-hidden rounded-md border border-[#2C4159] bg-[#0B1117] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#1E2D3D] bg-[#0B1117]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-wider text-sky-400 uppercase">
                  {activeArticle.code} · {activeArticle.date} · {activeArticle.readTime}
                </div>
                <h2
                  id="article-modal-title"
                  className="mt-1 text-xl font-bold leading-snug tracking-tight text-slate-50 sm:text-2xl"
                >
                  {activeArticle.title}
                </h2>
              </div>
              <button
                id="close-article-modal"
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-[#24374B] bg-[#0F1722] text-slate-300 hover:border-sky-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-sky-100/90">{activeArticle.subtitle}</p>

              {/* Key Takeaways Box */}
              <div className="rounded border border-[#24374B] bg-[#0F1824] p-5">
                <div className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                  Key Takeaways
                </div>
                <ul className="space-y-2">
                  {activeArticle.keyTakeaways.map((t, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeArticle.sections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h3 className="text-lg font-bold tracking-tight text-slate-100">{sec.heading}</h3>
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm leading-relaxed text-slate-300 sm:text-[0.96rem]">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2 rounded border border-[#1E2D3D] bg-[#0F1722] p-4">
                      {sec.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {activeArticle.relatedDownload && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1E2D3D] pt-5">
                  <span className="font-mono text-xs text-slate-400">{activeArticle.sourceTag}</span>
                  <a
                    href={activeArticle.relatedDownload.href}
                    download={activeArticle.relatedDownload.filename}
                    className="inline-flex items-center gap-2 rounded bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {activeArticle.relatedDownload.label}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
