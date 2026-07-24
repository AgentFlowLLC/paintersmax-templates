'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FOUNDATION, Container, SectionHeading, SecondaryButton } from './FoundationUI'
import BeforeAfterSlider from './BeforeAfterSlider'

const PROJECTS = [
  {
    title: 'Spring Hill Colonial',
    tag: 'Exterior · Sherwin-Williams Naval',
    before: 'linear-gradient(135deg, #c9c2b4, #a89f8f)',
    after: 'linear-gradient(135deg, #1C3D5A, #14293e)',
  },
  {
    title: 'Lake Cherokee Clubhouse',
    tag: 'Commercial · 2-Coat Emerald',
    before: 'linear-gradient(135deg, #cfc9bd, #b0a999)',
    after: 'linear-gradient(135deg, #3d5c3f, #294129)',
  },
  {
    title: 'Oak Forest Kitchen',
    tag: 'Cabinet Refinish · Benjamin Moore Iron Ore',
    before: 'linear-gradient(135deg, #d8d2c4, #b7ae9c)',
    after: 'linear-gradient(135deg, #2c2c2e, #1a1a1c)',
  },
]

export default function ProjectShowcase() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <SectionHeading eyebrow="Project Showcase" title="Drag to See the Difference" subtitle="A sample of finished work across our service area." />
          <Link href="/gallery">
            <SecondaryButton>
              View Full Showcase <ArrowRight size={15} />
            </SecondaryButton>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PROJECTS.map((proj) => (
            <div key={proj.title}>
              <BeforeAfterSlider beforeGradient={proj.before} afterGradient={proj.after} />
              <h3 className="text-sm font-bold mt-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{proj.title}</h3>
              <p className="text-xs mt-0.5" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{proj.tag}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
