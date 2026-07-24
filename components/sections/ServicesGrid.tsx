'use client'

import Link from 'next/link'
import {
  Home, PaintRoller, ChefHat, Droplets, Fence, Layers, Hammer, Sparkles, Palette, ArrowRight,
} from 'lucide-react'
import { FOUNDATION, Container, SectionHeading } from './FoundationUI'
import { siteConfig } from '@/lib/site.config'

const ICONS: Record<string, React.ElementType> = {
  Home, PaintRoller, ChefHat, Droplets, Fence, Layers, Hammer, Sparkles, Palette,
}

export default function ServicesGrid() {
  const { services } = siteConfig

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What We Offer"
          title="Every Surface, One Trusted Crew"
          subtitle="From a single accent wall to a full commercial exterior — same crew, same materials standard, same warranty."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => {
            const Icon = ICONS[s.icon] ?? Home
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-xl border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}
              >
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: FOUNDATION.accentSoft }}>
                  <Icon size={20} color={FOUNDATION.accent} />
                </div>
                <h3 className="text-lg font-bold mb-1.5" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
                  {s.title}
                </h3>
                <p className="text-sm mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
                  {s.short}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}>
                    {s.priceRange}
                  </span>
                  <ArrowRight size={16} color={FOUNDATION.accent} className="transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
