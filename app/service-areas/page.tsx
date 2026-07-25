import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { Container, FOUNDATION } from '@/components/sections/FoundationUI'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: `Service Areas | ${siteConfig.company.name}`,
  description: `${siteConfig.company.name} proudly serves ${siteConfig.cities.map((c) => c.name).join(', ')} and the surrounding East Texas communities.`,
}

export default function ServiceAreasPage() {
  const { company, cities } = siteConfig

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl text-center mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
            Service Areas
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            Proudly Serving East Texas
          </h1>
          <p className="text-base" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            {company.name} sends dedicated crews to every community below. Pick your city for local project examples and coverage details.
          </p>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/service-areas/${city.slug}`}
                className="rounded-xl border p-6 transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} color={FOUNDATION.accent} />
                  <h2 className="text-lg font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{city.name}</h2>
                </div>
                <p className="text-sm mb-4" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{city.intro}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {city.neighborhoods.map((n) => (
                    <span key={n} className="text-[10px] font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: FOUNDATION.accentSoft, color: FOUNDATION.accent }}>
                      {n}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-semibold flex items-center gap-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}>
                  View {city.name} Coverage <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
