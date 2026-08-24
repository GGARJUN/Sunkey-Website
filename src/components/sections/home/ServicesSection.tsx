'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Cpu, Code2, Wifi, Navigation, Zap, Settings, Factory, FlaskConical, Cable, Users, BookOpen, TestTubes } from 'lucide-react'
import { AnimateOnView } from '@/components/ui/AnimateOnView'
import { DESIGN_SERVICES, MANUFACTURING_SERVICES, RESOURCE_SERVICES, type ServiceData } from '@/lib/data/services'

const ICON_MAP: Record<string, React.ElementType> = {
  Cpu, Code2, Wifi, Navigation, Zap, Settings, Factory, FlaskConical, Cable, Users, BookOpen, TestTubes,
}

const TABS = [
  { id: 'design',        label: 'Design & Engineering', services: DESIGN_SERVICES        },
  { id: 'manufacturing', label: 'Manufacturing',        services: MANUFACTURING_SERVICES },
  { id: 'resources',     label: 'Contract Resources',   services: RESOURCE_SERVICES      },
] as const

type TabId = typeof TABS[number]['id']

export function ServicesSection() {
  const [active, setActive] = useState<TabId>('design')
  const currentTab = TABS.find(t => t.id === active)!

  return (
    /* WHITE background — dark cards on white */
    <section id="services" className="py-[120px] bg-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-14 items-end mb-14">
          <AnimateOnView>
            <div className="section-label">What We Do</div>
            <h2 className="font-extrabold tracking-tightest leading-[1.1] heading-dark"
                style={{ fontSize: 'clamp(2rem,3.5vw,2.8rem)' }}>
              Every service your hardware
              <br />
              <span className="gradient-text">team needs, in one place.</span>
            </h2>
          </AnimateOnView>
          <AnimateOnView delay={0.1}>
            <p className="text-[0.95rem] leading-[1.72] body-dark lg:max-w-[380px] lg:self-end">
              From concept validation and PCB design through to PCBA, testing, and delivery.
              Every service connected so nothing gets lost between vendors.
            </p>
          </AnimateOnView>
        </div>

        <div role="tablist" className="flex border-b border-[#E8E9EE] mb-10">
          {TABS.map(tab => (
            <button key={tab.id} role="tab" aria-selected={active === tab.id}
                    onClick={() => setActive(tab.id)}
                    className={['px-6 py-3.5 text-[0.85rem] font-semibold border-b-2 -mb-px cursor-pointer transition-all',
                      active === tab.id ? 'text-accent border-accent' : 'text-[#9299A6] border-transparent hover:text-[#5A6072]',
                    ].join(' ')}
                    style={{ transitionDuration:'250ms' }}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentTab.services.map((service, i) => (
            <AnimateOnView key={service.slug} delay={i * 0.07} className="h-full">
              <ServiceCard service={service} />
            </AnimateOnView>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServiceCard({ service }: { service: ServiceData }) {
  const Icon = ICON_MAP[service.icon] ?? Cpu

  const imageMap: Record<string, string> = {
    'pcb-design': '/images/work/groundlink-power-board.jpg',
    'embedded-firmware': '/images/work/m66-iot-logger.jpg',
    'iot-wireless': '/images/work/bg95-iot-logger.jpg',
    'drone-uav-electronics': '/images/work/agri-drone-rtk-gps.jpg',
    'high-speed-fpga-design': '/images/work/groundlink-lcd-driver.jpg',
    'hardware-system-design': '/images/work/radar-dome-module.jpg',
    'pcba-manufacturing': '/images/work/leaf-distribution-board.jpg',
    'rapid-prototyping': '/images/work/obd-diagnostics-dongle.jpg',
    'cable-harness-box-build': '/images/work/groundlink-power-board.jpg',
    'contract-engineering': '/images/work/angels-share-monitor.jpg',
    'skill-augmentation': '/images/work/gps-tracker-zed-f9p.jpg',
    'system-integration': '/images/work/boiler-management.jpg',
  }

  return (
    <Link href={`/services/${service.slug}`} className="group overflow-hidden rounded-[16px] border border-[#E3E5EA] bg-[#171A21] flex flex-col cursor-pointer h-full transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_35px_rgba(255,90,31,0.14)]">
      <div className="relative h-[150px] overflow-hidden">
        <Image
          src={imageMap[service.slug] ?? '/images/work/groundlink-power-board.jpg'}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171A21] via-[#171A21]/10 to-transparent" />
        <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-black/45 border border-white/15 backdrop-blur-sm flex items-center justify-center">
          <Icon size={21} className="text-accent" strokeWidth={1.7} aria-hidden="true" />
        </div>
        <ArrowRight size={16} strokeWidth={2} className="absolute top-4 right-4 text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      </div>

      <div className="p-5 pt-3 flex flex-col flex-1">
        <div className="font-bold text-white mb-2 group-hover:text-accent transition-colors duration-250" style={{ fontSize:'0.98rem', letterSpacing:'-0.02em' }}>
          {service.name}
        </div>
        <p className="text-[0.82rem] leading-[1.65] text-white/58 mb-5 flex-1">{service.shortDescription}</p>
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {service.specs.slice(0,4).map(spec => <span key={spec} className="card-tag group-hover:!bg-accent group-hover:!text-white">{spec}</span>)}
        </div>
      </div>
    </Link>
  )
}
