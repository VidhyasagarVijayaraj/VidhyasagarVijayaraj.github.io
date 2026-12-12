import React from 'react'

interface SectionHeaderProps {
  index: string
  kicker: string
  title: string
  description?: string
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  kicker,
  title,
  description,
}) => (
  <div className="mb-10 sm:mb-12">
    <div className="mb-3 flex items-center gap-3">
      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-sky-400">
        {index} // {kicker}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-[#1E2D3D] via-[#283C52] to-transparent" />
    </div>
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <h2 className="text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-3xl lg:text-[2.15rem]">
        {title}
      </h2>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-[0.95rem]">
          {description}
        </p>
      )}
    </div>
  </div>
)
