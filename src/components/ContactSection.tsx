import React, { useState } from 'react'
import { Check, Copy, Download, Mail, Phone, Send } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { SectionHeader } from './SectionHeader'

export const ContactSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto' | 'error'>('idle')

  const copyValue = async (val: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(val)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2200)
    } catch {
      // Fallback if clipboard API restricted
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2200)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return

    if (PROFILE.formspreeEndpoint) {
      setStatus('submitting')
      try {
        const res = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, company, message }),
        })
        if (res.ok) {
          setStatus('sent')
          setName('')
          setEmail('')
          setCompany('')
          setMessage('')
        } else {
          setStatus('error')
        }
      } catch {
        setStatus('error')
      }
      return
    }

    // Default zero-backend mailto composer
    const subject = encodeURIComponent(
      `Portfolio Inquiry — ${company ? `${company} (${name})` : name}`,
    )
    const body = encodeURIComponent(
      `Hi Vidhyasagar,\n\n${message}\n\nBest regards,\n${name}${company ? `\n${company}` : ''}\n${email}`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          kicker="CONTACT & AVAILABILITY"
          title="Ready to Contribute Across Sydney Construction & Development"
          description="Available for immediate conversations regarding Project Coordinator, Project Engineer, Assistant Project Manager, and Development Coordinator opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Actions */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="cad-panel rounded-md p-5 sm:p-6">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                Availability &amp; Work Rights
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Based in <strong>Sydney, NSW</strong> with{' '}
                <strong>{PROFILE.workRights.visa}</strong> —{' '}
                <span className="text-amber-300">{PROFILE.workRights.status}</span>.
              </p>

              <div className="mt-6 space-y-3">
                {/* Direct Phone */}
                <div className="flex items-center justify-between gap-3 rounded border border-[#1E2D3D] bg-[#0B121B] p-3">
                  <a
                    id="contact-call-phone"
                    href={`tel:${PROFILE.phoneHref}`}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-sm font-medium text-slate-100 hover:text-sky-300"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                    <span className="truncate font-mono">{PROFILE.phoneDisplay}</span>
                  </a>
                  <button
                    id="contact-copy-phone"
                    type="button"
                    onClick={() => copyValue(PROFILE.phoneDisplay, 'phone')}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-[#24374B] px-2.5 py-1 font-mono text-[10.5px] text-slate-300 hover:border-sky-400 hover:text-sky-200"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Email */}
                <div className="flex items-center justify-between gap-3 rounded border border-[#1E2D3D] bg-[#0B121B] p-3">
                  <a
                    id="contact-send-email"
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-xs font-medium text-slate-100 hover:text-sky-300 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                    <span className="truncate font-mono">{PROFILE.email}</span>
                  </a>
                  <button
                    id="contact-copy-email"
                    type="button"
                    onClick={() => copyValue(PROFILE.email, 'email')}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-[#24374B] px-2.5 py-1 font-mono text-[10.5px] text-slate-300 hover:border-sky-400 hover:text-sky-200"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  id="contact-linkedin"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded border border-[#1E2D3D] bg-[#0B121B] p-3 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:text-sky-300"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 fill-current text-sky-400" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span className="truncate">{PROFILE.linkedinLabel}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-slate-400 uppercase">Open</span>
                </a>
              </div>

              <div className="mt-5 border-t border-[#1E2D3D] pt-5">
                <a
                  id="contact-resume-download"
                  href={PROFILE.resumePdfUrl}
                  download={PROFILE.resumeFilename}
                  className="flex w-full items-center justify-center gap-2 rounded bg-amber-500 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                >
                  <Download className="h-4 w-4" />
                  Download 2-Page Resume (PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Right: Lightweight Inquiry Form */}
          <div className="min-w-0 lg:col-span-7">
            <form onSubmit={handleSubmit} className="cad-panel rounded-md p-5 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2D3D] pb-3">
                <h3 className="text-lg font-bold text-slate-100">Send a Direct Message</h3>
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  {PROFILE.formspreeEndpoint ? 'INSTANT WEB DELIVERY' : 'DIRECT EMAIL COMPOSER'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block font-mono text-[11px] text-slate-400 uppercase">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full rounded border border-[#24374B] bg-[#0B121B] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block font-mono text-[11px] text-slate-400 uppercase">
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@builder.com.au"
                    className="w-full rounded border border-[#24374B] bg-[#0B121B] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-company" className="mb-1.5 block font-mono text-[11px] text-slate-400 uppercase">
                  Company / Role (Optional)
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Project Engineer role — Sydney Metro / Residential"
                  className="w-full rounded border border-[#24374B] bg-[#0B121B] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block font-mono text-[11px] text-slate-400 uppercase">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview availability, or request references..."
                  className="w-full rounded border border-[#24374B] bg-[#0B121B] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  id="contact-submit"
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex cursor-pointer items-center gap-2 rounded bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                </button>

                {status === 'sent' && (
                  <span className="font-mono text-xs text-emerald-400">
                    Message sent — thank you! I will reply promptly.
                  </span>
                )}
                {status === 'mailto' && (
                  <span className="font-mono text-xs text-sky-300">
                    Opened your email client with a pre-filled draft to {PROFILE.email}.
                  </span>
                )}
                {status === 'error' && (
                  <span className="font-mono text-xs text-amber-400">
                    Could not submit via form — please email {PROFILE.email} directly.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
