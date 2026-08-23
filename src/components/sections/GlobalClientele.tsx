'use client'

import { AnimateOnView } from '@/components/ui/AnimateOnView'

/* ── Country coordinates on 1000×500 Mercator SVG ─────── */
const ORIGIN = { x: 700, y: 268, label: 'India' }
const DESTS = [
  { id: 'usa',     x: 168, y: 208, label: 'USA'         },
  { id: 'canada',  x: 192, y: 155, label: 'Canada'      },
  { id: 'ireland', x: 424, y: 138, label: 'Ireland'     },
  { id: 'swiss',   x: 484, y: 163, label: 'Switzerland' },
  { id: 'france',  x: 453, y: 174, label: 'France'      },
  { id: 'germany', x: 492, y: 150, label: 'Germany'     },
  { id: 'italy',   x: 496, y: 188, label: 'Italy'       },
]

const STATS = [
  { value: '30+', unit: 'Yrs',      label: 'Combined Experience' },
  { value: '50+', unit: 'Products', label: 'Delivered'           },
  { value: 'E2E', unit: '',         label: 'End-to-End Solutions' },
  { value: '20+', unit: 'Global',   label: 'Customers'           },
]

export function GlobalClientele() {
  return (
    <section className="py-[100px] bg-bg">
      <div className="section-container">
        <AnimateOnView className="text-center mb-12">
          <div className="section-label">Global Reach</div>
          <h2 className="font-extrabold tracking-tightest leading-[1.1] text-white"
              style={{ fontSize: 'clamp(2rem,3.5vw,2.8rem)' }}>
            Our Global <span className="gradient-text">Clientele</span>
          </h2>
          <p className="text-[0.92rem] text-white/45 mt-3">
            Serving hardware teams across 3 continents from Chennai, India
          </p>
        </AnimateOnView>

        {/* World Map with wrapper div for styles */}
        <div className="w-full overflow-hidden rounded-card mb-12" style={{ background:'rgba(20,23,30,0.7)', border:'1px solid var(--border-card)' }}>
          <AnimateOnView className="w-full">
            <svg viewBox="0 0 1000 500" className="w-full h-auto" aria-label="World map — Sunkey global clients">
              <defs>
                <pattern id="grid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="0.8" cy="0.8" r="0.7" fill="rgba(255,255,255,0.06)" />
                </pattern>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <filter id="glow-strong" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {/* World background grid */}
              <rect width="1000" height="500" fill="url(#grid)" />

              {/* ── Continent fills ── */}
              {[
                { d:'M 68,88 L 155,62 L 228,72 L 292,100 L 322,150 L 312,222 L 286,282 L 252,314 L 225,314 L 198,292 L 176,268 L 152,238 L 126,204 L 100,172 L 74,142 Z', label:'North America' },
                { d:'M 285,52 L 340,46 L 362,66 L 355,96 L 322,108 L 288,96 Z', label:'Greenland' },
                { d:'M 198,292 L 262,288 L 284,322 L 278,374 L 260,428 L 235,474 L 208,474 L 188,444 L 176,396 L 178,348 Z', label:'South America' },
                { d:'M 418,88 L 502,78 L 538,102 L 546,138 L 526,170 L 492,186 L 456,186 L 428,164 L 418,138 Z', label:'Europe' },
                { d:'M 452,64 L 492,58 L 512,80 L 502,112 L 478,118 L 454,96 Z', label:'Scandinavia' },
                { d:'M 412,100 L 434,94 L 442,112 L 430,126 L 413,118 Z', label:'UK' },
                { d:'M 424,186 L 514,178 L 546,216 L 552,282 L 536,358 L 512,432 L 480,478 L 450,478 L 416,446 L 402,382 L 402,302 L 416,242 Z', label:'Africa' },
                { d:'M 548,198 L 598,192 L 618,232 L 602,272 L 566,278 L 542,254 Z', label:'Middle East' },
                { d:'M 614,190 L 688,182 L 718,140 L 762,102 L 848,90 L 898,110 L 908,158 L 888,204 L 856,232 L 822,248 L 788,264 L 758,270 L 732,258 L 708,238 L 690,278 L 672,304 L 646,340 L 622,336 L 606,296 L 608,246 Z', label:'Asia' },
                { d:'M 756,352 L 872,346 L 900,382 L 896,436 L 864,462 L 812,462 L 768,438 L 748,400 Z', label:'Australia' },
              ].map(cont => (
                <path key={cont.label} d={cont.d}
                      fill="rgba(255,90,31,0.08)" stroke="rgba(255,90,31,0.18)" strokeWidth="0.8" />
              ))}

              {/* ── Shipment lines from India ── */}
              {DESTS.map((dest, i) => {
                const pathId = `ship-${dest.id}`
                return (
                  <g key={dest.id}>
                    <line x1={ORIGIN.x} y1={ORIGIN.y} x2={dest.x} y2={dest.y}
                          stroke="rgba(255,90,31,0.2)" strokeWidth="1" strokeDasharray="4 6" />
                    <path id={pathId}
                          d={`M ${ORIGIN.x} ${ORIGIN.y} L ${dest.x} ${dest.y}`}
                          fill="none" />
                    <circle r="3.5" fill="#FF5A1F" filter="url(#glow)" opacity="0.9">
                      <animateMotion dur={`${2.5 + i * 0.3}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
                        <mpath href={`#ship-${dest.id}`} />
                      </animateMotion>
                    </circle>
                  </g>
                )
              })}

              {/* ── Origin — India ── */}
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="14" fill="none" stroke="#FF5A1F" strokeWidth="0.8" opacity="0.3"
                      style={{ animation:'mapSonar 2.5s ease-out infinite' }} />
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="8" fill="rgba(255,90,31,0.25)" stroke="#FF5A1F" strokeWidth="1.5" />
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4" fill="#FF5A1F" filter="url(#glow-strong)" />
              <text x={ORIGIN.x} y={ORIGIN.y + 22} textAnchor="middle" fill="white"
                    fontSize="10.5" fontFamily="Poppins, sans-serif" fontWeight="700">{ORIGIN.label}</text>

              {/* ── Destination dots ── */}
              {DESTS.map(dest => (
                <g key={`dot-${dest.id}`}>
                  <circle cx={dest.x} cy={dest.y} r="5.5" fill="rgba(255,90,31,0.2)" stroke="#FF5A1F" strokeWidth="1.5" />
                  <circle cx={dest.x} cy={dest.y} r="2.5" fill="#FF5A1F" filter="url(#glow)" />
                  <text x={dest.x} y={dest.y - 9} textAnchor="middle"
                        fill="rgba(255,255,255,0.88)" fontSize="9" fontFamily="Poppins, sans-serif" fontWeight="600">
                    {dest.label}
                  </text>
                </g>
              ))}
            </svg>
          </AnimateOnView>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-border-card rounded-card overflow-hidden">
          {STATS.map((s, i) => (
            <div key={s.label}
                 className={['flex flex-col items-center justify-center py-8 px-4 text-center',
                   i < STATS.length - 1 ? 'border-r border-border-card' : ''].join(' ')}>
              <div className="font-black tracking-tightest gradient-text mb-0.5"
                   style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
                {s.value}{s.unit ? <span className="text-[0.55em] font-bold text-white/60 ml-1">{s.unit}</span> : null}
              </div>
              <div className="text-[0.75rem] text-white/45 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes mapSonar {
          0%   { r: 14; opacity: 0.5; }
          100% { r: 30; opacity: 0; }
        }
      `}</style>
    </section>
  )
}