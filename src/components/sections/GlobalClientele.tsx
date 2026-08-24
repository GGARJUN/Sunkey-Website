'use client'

import Image from 'next/image'
import { AnimateOnView } from '@/components/ui/AnimateOnView'

const ORIGIN = { x: 700, y: 268, label: 'India' }
const DESTS = [
  { id: 'usa',     x: 168, y: 208, label: 'USA'         },
  { id: 'canada',  x: 192, y: 155, label: 'Canada'      },
  { id: 'ireland', x: 424, y: 138, label: 'Ireland'     },
  { id: 'germany', x: 492, y: 150, label: 'Germany'     },
  { id: 'swiss',   x: 484, y: 163, label: 'Switzerland' },
  { id: 'france',  x: 453, y: 174, label: 'France'      },
  { id: 'italy',   x: 496, y: 188, label: 'Italy'       },
]

const STATS = [
  { value: '30+', unit: 'Years', label: 'Combined Experience', icon: 'award' },
  { value: '50+', unit: 'Products', label: 'Delivered', icon: 'box' },
  { value: 'E2E', unit: '', label: 'End-to-End Solutions', icon: 'code' },
  { value: '20+', unit: 'Global', label: 'Customers', icon: 'users' },
] as const

function Plane({ pathId, delay }: { pathId: string; delay: number }) {
  return (
    <g fill="none" stroke="#FF5A1F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" filter="url(#planeGlow)">
      <path d="M -10 -1 L -2 -1 L 5 -7 L 7 -7 L 4 -1 L 11 2 L 10 4 L 3 2 L 0 7 L -2 7 L -1 2 L -10 0 Z" fill="#FF5A1F" stroke="none">
        <animateMotion dur="6s" begin={`${delay}s`} repeatCount="indefinite" rotate="auto">
          <mpath href={`#${pathId}`} />
        </animateMotion>
      </path>
    </g>
  )
}

function StatIcon({ type }: { type: (typeof STATS)[number]['icon'] }) {
  const common = { fill: 'none', stroke: '#FF5A1F', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (type === 'award') return <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><circle {...common} cx="12" cy="9" r="5"/><path {...common} d="M8.5 13 7 22l5-3 5 3-1.5-9"/><path {...common} d="m12 6 1 2 2 .2-1.5 1.4.5 2.1-2-1-2 1 .5-2.1L9 8.2l2-.2z"/></svg>
  if (type === 'box') return <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path {...common} d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path {...common} d="m4.5 7.5 7.5 4 7.5-4M12 12v9"/></svg>
  if (type === 'code') return <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path {...common} d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/></svg>
  return <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><circle {...common} cx="9" cy="8" r="3"/><path {...common} d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 13.5a4.5 4.5 0 0 1 4 4.5"/></svg>
}

export function GlobalClientele() {
  return (
    <section className="py-[100px] bg-bg overflow-hidden">
      <div className="section-container">
        <AnimateOnView className="text-center mb-12">
          <div className="section-label">Global Reach</div>
          <h2 className="font-extrabold tracking-tightest leading-[1.1] text-white" style={{ fontSize: 'clamp(2rem,3.5vw,2.8rem)' }}>
            Our Global <span className="gradient-text">Clientele</span>
          </h2>
          <p className="text-[0.92rem] text-white/55 mt-3">Serving hardware teams across 3 continents from Chennai, India</p>
        </AnimateOnView>

        <AnimateOnView>
          <div className="relative w-full overflow-hidden rounded-[18px] border border-border-card bg-[#080B10] shadow-[0_20px_60px_rgba(0,0,0,0.25)]" style={{ aspectRatio: '2 / 1' }}>
            <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full" role="img" aria-label="Sunkey global clientele map showing routes from India to client countries">
              <defs>
                <pattern id="mapDots" width="7" height="7" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.15" fill="rgba(180,190,205,0.34)" />
                </pattern>
                <pattern id="mapGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="0.55" fill="rgba(255,255,255,0.08)" />
                </pattern>
                <filter id="mapGlow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="planeGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              <rect width="1000" height="500" fill="url(#mapGrid)" />

              {/* Stylised world map, intentionally subtle so routes remain the focus. */}
              {[
                'M68 88 L155 62 L228 72 L292 100 L322 150 L312 222 L286 282 L252 314 L225 314 L198 292 L176 268 L152 238 L126 204 L100 172 L74 142Z',
                'M285 52 L340 46 L362 66 L355 96 L322 108 L288 96Z',
                'M198 292 L262 288 L284 322 L278 374 L260 428 L235 474 L208 474 L188 444 L176 396 L178 348Z',
                'M418 88 L502 78 L538 102 L546 138 L526 170 L492 186 L456 186 L428 164 L418 138Z',
                'M452 64 L492 58 L512 80 L502 112 L478 118 L454 96Z',
                'M412 100 L434 94 L442 112 L430 126 L413 118Z',
                'M424 186 L514 178 L546 216 L552 282 L536 358 L512 432 L480 478 L450 478 L416 446 L402 382 L402 302 L416 242Z',
                'M548 198 L598 192 L618 232 L602 272 L566 278 L542 254Z',
                'M614 190 L688 182 L718 140 L762 102 L848 90 L898 110 L908 158 L888 204 L856 232 L822 248 L788 264 L758 270 L732 258 L708 238 L690 278 L672 304 L646 340 L622 336 L606 296 L608 246Z',
                'M756 352 L872 346 L900 382 L896 436 L864 462 L812 462 L768 438 L748 400Z',
              ].map((d, i) => <path key={i} d={d} fill="url(#mapDots)" opacity="0.9" />)}

              {/* Route paths */}
              {DESTS.map((dest, i) => {
                const pathId = `client-route-${dest.id}`
                const midX = (ORIGIN.x + dest.x) / 2
                const midY = Math.min(ORIGIN.y, dest.y) - (i < 2 ? 22 : 48 + (i % 3) * 12)
                const d = `M ${ORIGIN.x} ${ORIGIN.y} Q ${midX} ${midY} ${dest.x} ${dest.y}`
                return (
                  <g key={dest.id}>
                    <path id={pathId} d={d} fill="none" stroke="rgba(255,90,31,0.62)" strokeWidth="1.35" strokeDasharray="5 6" />
                    <Plane pathId={pathId} delay={i * 0.7} />
                  </g>
                )
              })}

              {/* Destination markers */}
              {DESTS.map(dest => (
                <g key={`dot-${dest.id}`}>
                  <circle cx={dest.x} cy={dest.y} r="9" fill="rgba(255,90,31,0.10)" stroke="#FF5A1F" strokeWidth="1" />
                  <circle cx={dest.x} cy={dest.y} r="4" fill="#FF5A1F" filter="url(#mapGlow)" />
                  <text x={dest.x} y={dest.y - 14} textAnchor="middle" fill="rgba(255,255,255,0.92)" fontSize="9.5" fontFamily="Poppins, sans-serif" fontWeight="600">{dest.label}</text>
                </g>
              ))}

              {/* India origin marker */}
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="24" fill="none" stroke="#FF5A1F" strokeWidth="1" opacity="0.35">
                <animate attributeName="r" values="20;38;20" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.45;0;0.45" dur="2.8s" repeatCount="indefinite" />
              </circle>
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="9" fill="rgba(255,90,31,0.18)" stroke="#FF5A1F" strokeWidth="1.5" />
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4" fill="#FF5A1F" filter="url(#mapGlow)" />
            </svg>

            {/* Real Sunkey logo anchored to India */}
            <div className="absolute flex items-center gap-3 pointer-events-none" style={{ left:'70%', top:'53.6%', transform:'translate(10px,-50%)' }}>
              <div className="relative w-[62px] h-[62px] sm:w-[70px] sm:h-[70px] rounded-full p-[2px] bg-gradient-to-br from-[#FF7A3D] to-[#EC4040] shadow-[0_0_30px_rgba(255,90,31,0.35)]">
                <Image src="/images/favicon.png" alt="Sunkey" fill sizes="70px" className="rounded-full" />
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="font-extrabold text-white text-[1rem] tracking-tight">SUNKEY</div>
                <div className="text-white/70 text-[0.66rem] font-medium">Chennai, India</div>
              </div>
            </div>
          </div>
        </AnimateOnView>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-[18px] overflow-hidden border border-border-card bg-[#0B0E13]">
          {STATS.map((s, i) => (
            <div key={s.label} className={[
              'flex items-center gap-4 px-7 py-6 min-h-[112px]',
              i < STATS.length - 1 ? 'lg:border-r border-border-card' : '',
              i < 2 ? 'border-b sm:border-b border-border-card lg:border-b-0' : '',
            ].join(' ')}>
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-white/[0.035] border border-white/[0.08] flex items-center justify-center shadow-[0_0_20px_rgba(255,90,31,0.05)]">
                <StatIcon type={s.icon} />
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline gap-1.5 font-extrabold tracking-tight leading-none gradient-text" style={{ fontSize:'clamp(1.85rem,3vw,2.55rem)' }}>
                  <span>{s.value}</span>{s.unit && <span className="text-white/90 font-bold text-[0.72em]">{s.unit}</span>}
                </div>
                <div className="mt-2 text-[0.78rem] font-medium text-white/55 leading-tight">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
