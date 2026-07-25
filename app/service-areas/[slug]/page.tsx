import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, ShieldCheck } from 'lucide-react'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { Container, FOUNDATION, SectionHeading, PrimaryButton } from '@/components/sections/FoundationUI'
import { siteConfig } from '@/lib/site.config'

function getCity(slug: string) {
  return siteConfig.cities.find((c) => c.slug === slug)
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const city = getCity(slug)
  const { company } = siteConfig

  if (!city) {
    return { title: `Service Area Not Found | ${company.name}` }
  }

  return {
    title: `Painting Services in ${city.name}, TX | ${company.name}`,
    description: `${company.name} provides professional painting services in ${city.name}, Texas and the surrounding ${city.neighborhoods.join(', ')} areas.`,
  }
}

export default async function ServiceAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const city = getCity(slug)
  const { company, services } = siteConfig

  if (!city) {
    return (
      <div>
        <Header />
        <Container className="py-20 text-center">
          <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>Service Area Not Found</h1>
          <p style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>No service area matching &quot;{slug}&quot; exists.</p>
          <Link href="/service-areas"><PrimaryButton className="mt-6">Back to Service Areas</PrimaryButton></Link>
        </Container>
        <Footer />
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: FOUNDATION.primary }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 20% 20%, rgba(156,122,60,0.3), transparent 55%)' }} />
        <Container className="relative py-20 sm:py-28">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck size={16} color={FOUNDATION.accent} />
            <span className="text-xs font-semibold tracking-wide uppercase" style={{ fontFamily: FOUNDATION.body, color: '#E8D9BC' }}>
              Licensed &amp; Insured · Est. {company.foundedYear}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.08] max-w-2xl" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
            Painting Services in {city.name}, Texas
          </h1>
          <p className="mt-5 text-base sm:text-lg max-w-xl" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.82)' }}>
            {city.intro}
          </p>
          <div className="mt-8">
            <Link href="/estimate"><PrimaryButton className="!bg-white"><span style={{ color: FOUNDATION.primary }}>Get a Free Estimate</span></PrimaryButton></Link>
          </div>
        </Container>
      </section>

      {/* Neighborhoods */}
      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Where We Work" title={`Neighborhoods We Serve in ${city.name}`} />
          <div className="flex flex-wrap gap-2">
            {city.neighborhoods.map((n) => (
              <span key={n} className="flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-full" style={{ backgroundColor: FOUNDATION.accentSoft, color: FOUNDATION.accent }}>
                <MapPin size={13} /> {n}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Services offered */}
      <section className="py-16" style={{ backgroundColor: FOUNDATION.card }}>
        <Container>
          <SectionHeading eyebrow="Services Available Here" title={`What We Offer in ${city.name}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-xl border p-5 transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ backgroundColor: FOUNDATION.bg, borderColor: FOUNDATION.border }}
              >
                <h3 className="text-sm font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{s.title}</h3>
                <p className="text-xs mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{s.short}</p>
                <p className="text-xs font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>{s.priceRange}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <Container>
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            Ready to Start Your {city.name} Project?
          </h2>
          <p className="text-sm mb-6 max-w-md mx-auto" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            Get a free, no-pressure estimate in under 3 minutes.
          </p>
          <Link href="/estimate"><PrimaryButton>Get a Free Estimate</PrimaryButton></Link>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
