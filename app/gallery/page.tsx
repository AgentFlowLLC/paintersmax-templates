import type { Metadata } from 'next'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { FOUNDATION, Container } from '@/components/sections/FoundationUI'
import GalleryGrid from '@/components/gallery/GalleryGrid'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: `Project Gallery | ${siteConfig.company.name}`,
  description: `Browse finished interior, exterior, cabinet, and specialty painting projects from ${siteConfig.company.name} across East Texas.`,
}

export default function GalleryPage() {
  const { company } = siteConfig

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl text-center mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
            Project Showcase
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            See the Work Before You Book It
          </h1>
          <p className="text-base" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            A sample of finished projects from {company.name} across our East Texas service area. Filter by service to see work most like yours.
          </p>
        </Container>
      </section>

      <section className="pb-20">
        <GalleryGrid />
      </section>

      <Footer />
    </div>
  )
}
