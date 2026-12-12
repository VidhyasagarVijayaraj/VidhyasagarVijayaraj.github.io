import React, { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_LINKS = [
  { id: 'credentials', label: 'Credentials' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Case Studies' },
  { id: 'insights', label: 'Insights' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
]

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2D3D] bg-[#090E14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          id="nav-brand-home"
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded border border-[#2C4159] bg-[#0F1722] font-mono text-xs font-bold tracking-wider text-sky-400 transition-colors group-hover:border-sky-400/70">
            VV
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-semibold tracking-tight text-slate-100">
              {PROFILE.fullName}
            </div>
            <div className="font-mono text-[10px] tracking-[0.12em] text-slate-400 uppercase">
              Sydney · CAPM® · Civil &amp; CPM
            </div>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              id={`nav-link-${item.id}`}
              href={`#${item.id}`}
              className="rounded px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#152030] hover:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            id="nav-resume-download"
            href={PROFILE.resumePdfUrl}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2 rounded bg-amber-500 px-3.5 py-2 text-xs font-semibold tracking-wide text-slate-950 transition-colors hover:bg-amber-400"
          >
            <Download className="h-3.5 w-3.5" />
            Resume PDF
          </a>
        </div>

        <button
          id="nav-mobile-toggle"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#1E2D3D] bg-[#0F1722] text-slate-300 md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#1E2D3D] bg-[#0B1117] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-[#152030] hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeFilename}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-amber-500 px-4 py-2.5 text-xs font-semibold tracking-wide text-slate-950"
            >
              <Download className="h-4 w-4" />
              Download Resume PDF
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
