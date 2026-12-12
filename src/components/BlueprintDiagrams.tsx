import React from 'react'
import type { DiagramType } from '../data/projects'

interface BlueprintDiagramProps {
  type: DiagramType
  compact?: boolean
}

export const BlueprintDiagram: React.FC<BlueprintDiagramProps> = ({ type, compact = false }) => {
  const wrapClass = compact
    ? 'cad-viewport relative w-full overflow-hidden border-b border-[#1E2D3D] p-4'
    : 'cad-viewport relative w-full overflow-hidden rounded border border-[#1E2D3D] p-5 sm:p-6'

  return (
    <div className={wrapClass}>
      {/* Subtle CAD corner registration marks */}
      <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-sky-400/50" />
      <span className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-sky-400/50" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-sky-400/50" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-sky-400/50" />

      {type === 'master-tracker' && <MasterTrackerDiagram compact={compact} />}
      {type === 'total-environment' && <TotalEnvironmentDiagram compact={compact} />}
      {type === 'sydney-metro-west' && <SydneyMetroWestDiagram compact={compact} />}
      {type === 'bim-workflow' && <BimWorkflowDiagram compact={compact} />}
      {type === 'property-dcf' && <PropertyDcfDiagram compact={compact} />}
      {type === 'smart-contracts' && <SmartContractsDiagram compact={compact} />}
    </div>
  )
}

/* 1. MASTER PROJECT TRACKER — Stage 1 Cascade Gantt & Hold-Point Logic */
const MasterTrackerDiagram: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg viewBox="0 0 680 265" className="h-auto w-full" role="img" aria-label="Master Project Tracker Stage 1 Cascade Delay Gantt Schematic">
    <text x="12" y="18" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
      DWG-01 // STAGE 1 FOUNDATION CASCADE · WORKDAY() + NSW HOLIDAY LOGIC
    </text>
    <text x="668" y="18" textAnchor="end" fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono, monospace">
      NET VARIANCE: +5 WD
    </text>
    <line x1="12" y1="28" x2="668" y2="28" stroke="#1E2D3D" strokeWidth="1" />

    {/* Week Grid Header */}
    {['OCT W2', 'OCT W3', 'OCT W4', 'NOV W1', 'NOV W2', 'NOV W3'].map((w, i) => (
      <g key={w}>
        <line x1={235 + i * 72} y1="36" x2={235 + i * 72} y2="215" stroke="#1E2D3D" strokeDasharray="2 3" />
        <text x={240 + i * 72} y="46" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
          {w}
        </text>
      </g>
    ))}

    {/* Gantt Rows */}
    {[
      { id: 'S1.04', name: 'Surveyor Site Peg-Out', x: 238, baseW: 34, slipW: 0, hold: false },
      { id: 'S1.05', name: 'Benching & Piering (Rain)', x: 274, baseW: 54, slipW: 28, hold: false, slipTxt: '+2d' },
      { id: 'S1.07', name: 'Internal Plumber Rough-In', x: 356, baseW: 46, slipW: 0, hold: false },
      { id: 'S1.10', name: 'HOLD: Steel Inspection', x: 416, baseW: 20, slipW: 30, hold: true, slipTxt: '+2d' },
      { id: 'S1.12', name: 'Concrete Slab Pour (Rain)', x: 472, baseW: 40, slipW: 20, hold: false, slipTxt: '+1d' },
      { id: 'S2.01', name: 'Stage 2 Frame Handover', x: 536, baseW: 112, slipW: 0, hold: false, next: true },
    ].map((row, idx) => {
      const y = 66 + idx * 25
      return (
        <g key={row.id}>
          <text x="14" y={y + 11} fill={row.hold ? '#F59E0B' : '#94A3B8'} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {row.id}
          </text>
          <text x="58" y={y + 11} fill={row.hold ? '#FDE68A' : '#E2E8F0'} fontSize="10" fontFamily="Inter, sans-serif">
            {row.name}
          </text>
          {/* Baseline bar */}
          <rect
            x={row.x}
            y={y}
            width={row.baseW}
            height="14"
            rx="2"
            fill={row.hold ? 'rgba(245, 158, 11, 0.25)' : row.next ? 'rgba(56, 189, 248, 0.18)' : 'rgba(56, 189, 248, 0.35)'}
            stroke={row.hold ? '#F59E0B' : '#38BDF8'}
            strokeWidth="1"
          />
          {/* Slip extension bar */}
          {row.slipW > 0 && (
            <>
              <rect
                x={row.x + row.baseW + 2}
                y={y}
                width={row.slipW}
                height="14"
                rx="2"
                fill="rgba(245, 158, 11, 0.42)"
                stroke="#F59E0B"
                strokeWidth="1"
              />
              <text x={row.x + row.baseW + row.slipW + 6} y={y + 10.5} fill="#F59E0B" fontSize="9" fontFamily="JetBrains Mono, monospace">
                {row.slipTxt}
              </text>
            </>
          )}
        </g>
      )
    })}

    {/* Footer Stage Rollup */}
    {!compact && (
      <g transform="translate(12, 226)">
        {[
          { lbl: 'STAGE 1: FOUNDATION', val: '16 TASKS', x: 0 },
          { lbl: 'STAGE 2: FRAME', val: '17 TASKS', x: 166 },
          { lbl: 'STAGE 3: LINING', val: '8 TASKS', x: 332 },
          { lbl: 'STAGE 4: FIT-OUT', val: '24 TASKS', x: 498 },
        ].map((s) => (
          <g key={s.lbl} transform={`translate(${s.x}, 0)`}>
            <rect width="156" height="30" rx="2" fill="#0F1722" stroke="#1E2D3D" />
            <text x="10" y="13" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">{s.lbl}</text>
            <text x="10" y="24" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">{s.val}</text>
          </g>
        ))}
      </g>
    )}
  </svg>
)

/* 2. TOTAL ENVIRONMENT — AUD 35M Field Control & Precast Trench Civil Section */
const TotalEnvironmentDiagram: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg viewBox="0 0 680 265" className="h-auto w-full" role="img" aria-label="Total Environment AUD 35M Project Delivery and Precast Civil Works Schematic">
    <text x="12" y="18" fill="#38BDF8" fontSize="9.8" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
      DWG-02 // AUD 35M DELIVERY PIPELINE &amp; CIVIL TRENCH
    </text>
    <text x="668" y="18" textAnchor="end" fill="#F59E0B" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
      24 MOS · SITE ENGINEERING
    </text>
    <line x1="12" y1="28" x2="668" y2="28" stroke="#1E2D3D" />

    {/* Top Workflow Chain */}
    {[
      { step: '01', title: 'Design Review', sub: 'Arch / Struct Clashes', x: 18 },
      { step: '02', title: 'RFI Control Gate', sub: 'Consultant Sign-off', x: 184 },
      { step: '03', title: 'Site & Civil Works', sub: 'Precast + Road Works', x: 350, accent: true },
      { step: '04', title: 'Claims & Variations', sub: 'Budget Verification', x: 516 },
    ].map((b, i) => (
      <g key={b.step} transform={`translate(${b.x}, 46)`}>
        <rect
          width="144"
          height="64"
          rx="3"
          fill={b.accent ? 'rgba(245, 158, 11, 0.12)' : '#0F1722'}
          stroke={b.accent ? '#F59E0B' : '#2C4159'}
        />
        <text x="12" y="20" fill={b.accent ? '#F59E0B' : '#38BDF8'} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          GATE {b.step}
        </text>
        <text x="12" y="38" fill="#F1F5F9" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          {b.title}
        </text>
        <text x="12" y="54" fill="#94A3B8" fontSize="9.5" fontFamily="Inter, sans-serif">
          {b.sub}
        </text>
        {i < 3 && (
          <path d="M 144 32 L 166 32 M 160 27 L 166 32 L 160 37" stroke="#38BDF8" strokeWidth="1.4" fill="none" />
        )}
      </g>
    ))}

    {/* Precast Water Supply Trench & Road Works CAD Cross-Section */}
    <g transform="translate(18, 132)">
      <rect width="644" height={compact ? '114' : '122'} rx="3" fill="#0B131E" stroke="#1E2D3D" />
      <text x="14" y="20" fill="#64748B" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        SECTION A-A // PRECAST WATER SUPPLY TRENCH &amp; INTERNAL CIVIL ROAD CORRIDOR
      </text>

      {/* Road Surface */}
      <rect x="20" y="46" width="222" height="16" fill="#1E293B" stroke="#475569" />
      <text x="131" y="57" textAnchor="middle" fill="#CBD5E1" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
        INTERNAL ROAD WEARING COURSE
      </text>
      <rect x="20" y="62" width="222" height="24" fill="#131D2B" stroke="#334155" strokeDasharray="3 2" />
      <text x="131" y="77" textAnchor="middle" fill="#64748B" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
        COMPACTED SUB-BASE &amp; KERB LINE
      </text>

      {/* Precast U-Trench */}
      <path d="M 268 46 L 414 46 L 414 54 L 268 54 Z" fill="rgba(245,158,11,0.3)" stroke="#F59E0B" />
      <path d="M 272 54 L 286 54 L 286 96 L 396 96 L 396 54 L 410 54 L 410 106 L 272 106 Z" fill="#152334" stroke="#38BDF8" strokeWidth="1.2" />
      {/* Service Pipes Inside Trench */}
      <circle cx="314" cy="78" r="10" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.5" />
      <circle cx="344" cy="78" r="10" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.5" />
      <circle cx="372" cy="80" r="8" fill="rgba(245,158,11,0.22)" stroke="#F59E0B" strokeWidth="1.4" />

      {/* Callouts (generous right margin within x<=630) */}
      <line x1="414" y1="50" x2="444" y2="50" stroke="#F59E0B" strokeWidth="1" />
      <text x="450" y="53" fill="#FDE68A" fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        REMOVABLE PRECAST COVER SLAB
      </text>
      <line x1="382" y1="80" x2="444" y2="78" stroke="#38BDF8" strokeWidth="1" />
      <text x="450" y="81" fill="#BAE6FD" fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        WATER SUPPLY SERVICE CONDUITS
      </text>
      <line x1="410" y1="100" x2="444" y2="100" stroke="#64748B" strokeWidth="1" />
      <text x="450" y="103" fill="#94A3B8" fontSize="8.3" fontFamily="JetBrains Mono, monospace">
        PRECAST RC U-CHANNEL TRENCH
      </text>
    </g>
  </svg>
)

/* 3. SYDNEY METRO WEST — 24km 9-Station Corridor & 3-Level WBS Schematic */
const SydneyMetroWestDiagram: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const stations = [
    { name: 'Westmead', x: 36 },
    { name: 'Parramatta', x: 112, major: true },
    { name: 'Olympic Pk', x: 192 },
    { name: 'N. Strathfield', x: 274 },
    { name: 'Burwood N.', x: 356 },
    { name: 'Five Dock', x: 432 },
    { name: 'The Bays', x: 504 },
    { name: 'Pyrmont', x: 572 },
    { name: 'Hunter St', x: 642, major: true },
  ]
  return (
    <svg viewBox="0 0 680 265" className="h-auto w-full" role="img" aria-label="Sydney Metro West 24km 9-Station Corridor and 3-Level WBS Schematic">
      <text x="12" y="18" fill="#38BDF8" fontSize="9.8" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
        DWG-03 // SYDNEY METRO WEST · 24 KM CORRIDOR &amp; 3-LEVEL WBS
      </text>
      <text x="668" y="18" textAnchor="end" fill="#F59E0B" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
        BUDGET: A$25.32B
      </text>
      <line x1="12" y1="28" x2="668" y2="28" stroke="#1E2D3D" />

      {/* Metro Line Alignment */}
      <line x1="36" y1="74" x2="642" y2="74" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="36" y1="80" x2="642" y2="80" stroke="rgba(56,189,248,0.28)" strokeWidth="1.5" strokeDasharray="4 4" />

      {stations.map((st, idx) => (
        <g key={st.name}>
          <circle
            cx={st.x}
            cy="74"
            r={st.major ? 7 : 5}
            fill="#0B1117"
            stroke={st.major ? '#F59E0B' : '#38BDF8'}
            strokeWidth={st.major ? 2.5 : 2}
          />
          <text
            x={st.x}
            y={idx % 2 === 0 ? 56 : 104}
            textAnchor="middle"
            fill={st.major ? '#FDE68A' : '#CBD5E1'}
            fontSize="8.8"
            fontFamily="JetBrains Mono, monospace"
            fontWeight={st.major ? '700' : '400'}
          >
            {st.name}
          </text>
        </g>
      ))}

      {/* 3-Level WBS Architecture */}
      <g transform="translate(14, 128)">
        <rect x="210" y="0" width="232" height="28" rx="2" fill="rgba(245,158,11,0.16)" stroke="#F59E0B" />
        <text x="326" y="17.5" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          L1 · SYDNEY METRO WEST (32 WBS PKG)
        </text>
        <line x1="326" y1="28" x2="326" y2="42" stroke="#38BDF8" />
        <line x1="78" y1="42" x2="574" y2="42" stroke="#38BDF8" />

        {[
          { id: '1.0', title: 'Initiation & Planning', sub: 'Charter · Scope · CCB', x: 4 },
          { id: '2.0', title: 'Design & Approvals', sub: '2.1.1 Design · 2.2.1 Acq.', x: 168 },
          { id: '3.0', title: 'Tunnelling & Stations', sub: '24 km TBM · 9 Boxes', x: 332 },
          { id: '4.0', title: 'Systems & Handover', sub: 'CPM · QA · Commissioning', x: 496 },
        ].map((pkg) => (
          <g key={pkg.id} transform={`translate(${pkg.x}, 50)`}>
            <line x1="74" y1="-8" x2="74" y2="0" stroke="#38BDF8" />
            <rect width="152" height={compact ? '56' : '64'} rx="2" fill="#0F1722" stroke="#263B52" />
            <text x="10" y="17" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">WBS {pkg.id}</text>
            <text x="10" y="34" fill="#F1F5F9" fontSize="10.5" fontWeight="600" fontFamily="Space Grotesk, sans-serif">{pkg.title}</text>
            <text x="10" y="49" fill="#94A3B8" fontSize="8.5" fontFamily="Inter, sans-serif">{pkg.sub}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}

/* 4. BIM 3D -> 7D WORKFLOW SYNCHRONISATION */
const BimWorkflowDiagram: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg viewBox="0 0 680 250" className="h-auto w-full" role="img" aria-label="3D to 7D BIM Data Synchronisation Schematic">
    <text x="12" y="18" fill="#38BDF8" fontSize="9.8" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
      DWG-04 // INTEGRATED 3D → 7D BIM PIPELINE (90 HD)
    </text>
    <text x="668" y="18" textAnchor="end" fill="#F59E0B" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
      SINGLE SOURCE OF TRUTH
    </text>
    <line x1="12" y1="28" x2="668" y2="28" stroke="#1E2D3D" />

    {[
      { dim: '3D BIM', tool: 'Autodesk Revit', stat: '256.9 m² GFA', detail: 'Arch + Struct Model', x: 16 },
      { dim: '4D BIM', tool: 'Navisworks + MSP', stat: '203-Day CPM', detail: 'Overlapped Trades', x: 180 },
      { dim: '5D BIM', tool: 'CostX + Rawlinsons', stat: 'A$697,484', detail: '16-Element BoQ', x: 344, amber: true },
      { dim: '7D BIM', tool: 'Autodesk Insight', stat: '−61% CO₂e', detail: 'Precast / Timber / Lux', x: 508 },
    ].map((n, i) => (
      <g key={n.dim} transform={`translate(${n.x}, 48)`}>
        <rect
          width="148"
          height="112"
          rx="3"
          fill={n.amber ? 'rgba(245,158,11,0.11)' : '#0F1722'}
          stroke={n.amber ? '#F59E0B' : '#263B52'}
        />
        <text x="12" y="22" fill={n.amber ? '#F59E0B' : '#38BDF8'} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          {n.dim}
        </text>
        <text x="12" y="42" fill="#F1F5F9" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          {n.tool}
        </text>
        <line x1="12" y1="54" x2="136" y2="54" stroke="#1E2D3D" />
        <text x="12" y="76" fill={n.amber ? '#FDE68A' : '#38BDF8'} fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          {n.stat}
        </text>
        <text x="12" y="96" fill="#94A3B8" fontSize="9.5" fontFamily="Inter, sans-serif">
          {n.detail}
        </text>
        {i < 3 && (
          <path d="M 148 56 L 164 56 M 158 51 L 164 56 L 158 61" stroke="#38BDF8" strokeWidth="1.5" fill="none" />
        )}
      </g>
    ))}

    {!compact && (
      <g transform="translate(16, 178)">
        <rect width="640" height="54" rx="2" fill="#0B131E" stroke="#1E2D3D" />
        <text x="14" y="20" fill="#64748B" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
          7D EMBODIED CARBON BENCHMARK — MATERIAL SUBSTITUTION REDUCTIONS
        </text>
        {[
          { lbl: 'Precast Concrete Walls', pct: 61, x: 14 },
          { lbl: 'Timber Double-Glazed Windows', pct: 50, x: 228 },
          { lbl: 'Sustainable Timber Doors', pct: 44, x: 442 },
        ].map((c) => (
          <g key={c.lbl} transform={`translate(${c.x}, 28)`}>
            <text x="0" y="10" fill="#CBD5E1" fontSize="8.5" fontFamily="Inter, sans-serif">{c.lbl}</text>
            <rect x="0" y="14" width="180" height="6" rx="1" fill="#1E2D3D" />
            <rect x="0" y="14" width={1.8 * c.pct} height="6" rx="1" fill="#38BDF8" />
            <text x="180" y="10" textAnchor="end" fill="#F59E0B" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              −{c.pct}%
            </text>
          </g>
        ))}
      </g>
    )}
  </svg>
)

/* 5. PROPERTY FEASIBILITY — 63 George St Capital Structure & IRR Sensitivity */
const PropertyDcfDiagram: React.FC<{ compact?: boolean }> = () => (
  <svg viewBox="0 0 680 265" className="h-auto w-full" role="img" aria-label="63 George Street Brisbane DCF Capital Structure and Sensitivity Analysis">
    <text x="12" y="18" fill="#38BDF8" fontSize="9.8" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
      DWG-05 // 63 GEORGE ST BRISBANE CBD · 10-YR DCF &amp; SENSITIVITY
    </text>
    <text x="668" y="18" textAnchor="end" fill="#F59E0B" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
      ASSET SCALE: A$458.5M
    </text>
    <line x1="12" y1="28" x2="668" y2="28" stroke="#1E2D3D" />

    {/* Left: Capital Structure LVR vs IRR & DCR */}
    <text x="14" y="48" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
      CAPITAL STRUCTURE (LEVERED IRR)
    </text>
    {[
      { lvr: '50/50 LVR', irr: 9.5, npv: '-$7.7M', dcr: '2.25x', opt: false },
      { lvr: '60/40 LVR', irr: 10.93, npv: '+$12.1M', dcr: '1.88x', opt: false },
      { lvr: '70/30 Base', irr: 13.0, npv: '+$32.0M', dcr: '1.61x', opt: false, base: true },
      { lvr: '80/20 Opt.', irr: 15.83, npv: '+$47.2M', dcr: '1.41x', opt: true },
    ].map((row, idx) => {
      const y = 64 + idx * 42
      const barW = (row.irr / 18) * 168
      return (
        <g key={row.lvr}>
          <text x="14" y={y + 12} fill={row.opt ? '#FDE68A' : '#E2E8F0'} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {row.lvr}
          </text>
          <text x="14" y={y + 25} fill="#64748B" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
            NPV {row.npv} · DCR {row.dcr}
          </text>
          <rect x="114" y={y + 3} width="168" height="16" rx="2" fill="#0F1722" stroke="#1E2D3D" />
          <rect
            x="114"
            y={y + 3}
            width={barW}
            height="16"
            rx="2"
            fill={row.opt ? '#F59E0B' : row.base ? '#38BDF8' : 'rgba(56, 189, 248, 0.45)'}
          />
          <text x={120 + barW} y={y + 15} fill={row.opt ? '#F59E0B' : '#BAE6FD'} fontSize="9.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {row.irr.toFixed(2)}%
          </text>
        </g>
      )
    })}

    {/* Vertical Divider */}
    <line x1="340" y1="40" x2="340" y2="246" stroke="#1E2D3D" />

    {/* Right: Tornado Sensitivity around 13.00% Base IRR (wide clean gutter for labels & values) */}
    <text x="354" y="48" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
      IRR SENSITIVITY AROUND 13.00% BASE CASE
    </text>
    {/* Scale 9%..17% mapped cleanly to x=468..636 (168px span); 13.00% base line at x=552 */}
    <line x1="552" y1="58" x2="552" y2="224" stroke="#F59E0B" strokeDasharray="3 3" />
    <text x="552" y="242" textAnchor="middle" fill="#F59E0B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
      BASE 13.00%
    </text>
    {[
      { name: 'Rent Growth', low: 10.53, high: 15.26, y: 72 },
      { name: 'Int. Rate', low: 10.04, high: 14.95, y: 112 },
      { name: 'Term. Yield', low: 11.57, high: 14.62, y: 152 },
      { name: 'Vacancy', low: 12.42, high: 13.57, y: 192 },
    ].map((s) => {
      const toX = (v: number) => 468 + ((v - 9) / 8) * 168
      const x1 = toX(s.low)
      const x2 = toX(s.high)
      return (
        <g key={s.name}>
          <text x="354" y={s.y + 11} fill="#E2E8F0" fontSize="9.2" fontFamily="Inter, sans-serif">{s.name}</text>
          <rect x={x1} y={s.y} width={552 - x1} height="16" rx="1.5" fill="rgba(245, 158, 11, 0.38)" stroke="#F59E0B" />
          <rect x={552} y={s.y} width={x2 - 552} height="16" rx="1.5" fill="rgba(56, 189, 248, 0.38)" stroke="#38BDF8" />
          <text x={x1 - 5} y={s.y + 11} textAnchor="end" fill="#FDE68A" fontSize="8.4" fontFamily="JetBrains Mono, monospace">
            {s.low.toFixed(1)}%
          </text>
          <text x={x2 + 5} y={s.y + 11} fill="#BAE6FD" fontSize="8.4" fontFamily="JetBrains Mono, monospace">
            {s.high.toFixed(1)}%
          </text>
        </g>
      )
    })}
  </svg>
)

/* 6. SMART CONTRACTS THESIS — Barrier Consensus & 4-Tier Adoption Roadmap */
const SmartContractsDiagram: React.FC<{ compact?: boolean }> = () => (
  <svg viewBox="0 0 680 265" className="h-auto w-full" role="img" aria-label="Smart Contracts Barrier Consensus and 2027-2028 Adoption Roadmap">
    <text x="12" y="18" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
      DWG-06 // PRACTITIONER BARRIER CONSENSUS (N=6) &amp; 2027–2028 ROADMAP
    </text>
    <text x="668" y="18" textAnchor="end" fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono, monospace">
      TECH + LEGAL = 54% WEIGHT
    </text>
    <line x1="12" y1="28" x2="668" y2="28" stroke="#1E2D3D" />

    {/* Left: Barrier Consensus Bars */}
    <text x="14" y="48" fill="#94A3B8" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
      CODED BARRIER FREQUENCY (TABLE 4.4)
    </text>
    {[
      { code: 'T01', label: 'Legacy Integration', pct: 100, count: '6/6', top: true },
      { code: 'L01', label: 'SOPA Legal Clarity', pct: 100, count: '6/6', top: true },
      { code: 'T02', label: 'Tech Skills Gap', pct: 83, count: '5/6', top: false },
      { code: 'L02', label: 'Data Privacy', pct: 83, count: '5/6', top: false },
      { code: 'I01', label: 'No Govt Mandate', pct: 83, count: '5/6', top: false },
      { code: 'C01', label: 'Cultural Resistance', pct: 67, count: '4/6', top: false },
    ].map((b, i) => {
      const y = 62 + i * 31
      return (
        <g key={b.code}>
          <text x="14" y={y + 12} fill={b.top ? '#F59E0B' : '#38BDF8'} fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {b.code}
          </text>
          <text x="44" y={y + 12} fill="#E2E8F0" fontSize="9.5" fontFamily="Inter, sans-serif">{b.label}</text>
          <rect x="164" y={y + 2} width="142" height="13" rx="1.5" fill="#0F1722" stroke="#1E2D3D" />
          <rect
            x="164"
            y={y + 2}
            width={1.42 * b.pct}
            height="13"
            rx="1.5"
            fill={b.top ? '#F59E0B' : 'rgba(56, 189, 248, 0.55)'}
          />
          <text x="314" y={y + 12} fill={b.top ? '#FDE68A' : '#94A3B8'} fontSize="9" fontFamily="JetBrains Mono, monospace">
            {b.count}
          </text>
        </g>
      )
    })}

    <line x1="352" y1="40" x2="352" y2="250" stroke="#1E2D3D" />

    {/* Right: 4-Tier Phased Roadmap */}
    <text x="368" y="48" fill="#94A3B8" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
      PHASED IMPLEMENTATION ROADMAP
    </text>
    {[
      { yr: '2027', tier: 'GOVERNMENT', action: 'Amend NSW SOPA for hybrid smart contracts', owner: 'NSW Building Commission' },
      { yr: '2027', tier: 'INDUSTRY', action: 'Standard templates & practitioner workshops', owner: 'Engineers Australia / PMI' },
      { yr: '2028', tier: 'FIRMS', action: 'Low-risk progress-claim payment pilots', owner: 'Tier-1 Contractors' },
      { yr: '2028', tier: 'TECH', action: 'Open APIs linking BIM (IFC) & CostX/ERP', owner: 'Software Vendors' },
    ].map((r, i) => {
      const y = 60 + i * 47
      return (
        <g key={r.tier} transform={`translate(368, ${y})`}>
          <rect width="296" height="40" rx="2" fill="#0F1722" stroke="#1E2D3D" />
          <rect width="46" height="40" rx="2" fill={r.yr === '2027' ? 'rgba(56,189,248,0.16)' : 'rgba(245,158,11,0.16)'} />
          <text x="23" y="24" textAnchor="middle" fill={r.yr === '2027' ? '#38BDF8' : '#F59E0B'} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {r.yr}
          </text>
          <text x="56" y="15" fill="#F1F5F9" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {r.tier} · <tspan fill="#64748B" fontWeight="400">{r.owner}</tspan>
          </text>
          <text x="56" y="30" fill="#CBD5E1" fontSize="9.2" fontFamily="Inter, sans-serif">
            {r.action}
          </text>
        </g>
      )
    })}
  </svg>
)
