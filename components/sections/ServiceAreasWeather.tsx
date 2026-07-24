'use client'

import Link from 'next/link'
import { MapPin, ArrowRight, CloudSun, Wind, Droplet } from 'lucide-react'
import { FOUNDATION, Container, SectionHeading } from './FoundationUI'
import { siteConfig } from '@/lib/site.config'

// Mock data for this demo — Section 4D wires this to the real Google Maps
// Platform Weather API (confirmed current/GA) keyed to the visitor's or
// selected city's coordinates.
const MOCK_WEATHER = { tempF: 78, condition: 'Partly Cloudy', windMph: 6, paintAdvisory: 'optimal' as const }

const ADVISORY_COPY: Record<string, { label: string; color: string }> = {
  optimal: { label: 'Optimal painting conditions today', color: FOUNDATION.good },
  caution: { label: 'Caution — check humidity before exterior work', color: FOUNDATION.warn },
  delay: { label: 'Delay recommended — rain in the forecast', color: FOUNDATION.danger },
}

export default function ServiceAreasWeather() {
  const { cities } = siteConfig
  const advisory = ADVISORY_COPY[MOCK_WEATHER.paintAdvisory]

  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: FOUNDATION.card }}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Where We Work" title="Serving East Texas" subtitle="Click your area for local pricing, neighborhoods served, and city-specific resources." />
            <div className="grid grid-cols-2 gap-4">
              {cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/service-areas/${city.slug}`}
                  className="group rounded-xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                  style={{ borderColor: FOUNDATION.border }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin size={14} color={FOUNDATION.accent} />
                    <h3 className="text-sm font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{city.name}</h3>
                  </div>
                  <p className="text-xs mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{city.intro}</p>
                  <span className="text-xs font-semibold flex items-center gap-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}>
                    View area <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Compact weather widget — supporting card, not a full section,
              per the blueprint's homepage IA. */}
          <div className="rounded-xl p-6" style={{ backgroundColor: FOUNDATION.primarySoft }}>
            <p className="text-xs font-semibold uppercase tracking-wide mb-4" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
              Today in {cities[0].name}
            </p>
            <div className="flex items-center gap-3 mb-4">
              <CloudSun size={36} color={FOUNDATION.primary} />
              <div>
                <p className="text-3xl font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{MOCK_WEATHER.tempF}°F</p>
                <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{MOCK_WEATHER.condition}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs mb-4" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
              <span className="flex items-center gap-1"><Wind size={12} /> {MOCK_WEATHER.windMph} mph</span>
              <span className="flex items-center gap-1"><Droplet size={12} /> Low humidity</span>
            </div>
            <div className="rounded-lg px-3 py-2.5" style={{ backgroundColor: FOUNDATION.card }}>
              <p className="text-xs font-semibold" style={{ fontFamily: FOUNDATION.body, color: advisory.color }}>
                {advisory.label}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
