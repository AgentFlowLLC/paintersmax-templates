import type { Metadata } from 'next'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { Container, FOUNDATION, SectionHeading } from '@/components/sections/FoundationUI'
import { siteConfig } from '@/lib/site.config'
import { ShieldCheck, Award, Star, BadgeCheck, HeartHandshake, MessageSquare, Users2, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.company.name}`,
  description: `Meet the team behind ${siteConfig.company.name} and see the milestones, values, and certifications that back every project we take on.`,
}

const MILESTONES = [
  { year: siteConfig.company.foundedYear, title: 'Founded in Tyler', desc: `${siteConfig.company.name} opens with a single crew and a simple promise: two coats, no exceptions.` },
  { year: siteConfig.company.foundedYear + 4, title: 'First Commercial Contract', desc: 'Expanded beyond residential work with our first HOA and property-management accounts.' },
  { year: siteConfig.company.foundedYear + 10, title: '1,000th Project Completed', desc: 'A decade in, we finished our thousandth job — still with the same crew-first approach.' },
  { year: 2026, title: 'Serving All of East Texas', desc: 'Now proudly serving Tyler, Whitehouse, Bullard, and Lindale with dedicated crews in each area.' },
]

const VALUES = [
  { icon: HeartHandshake, title: 'Integrity First', desc: 'We quote it straight, we show up when we say we will, and we stand behind the work after the truck leaves.' },
  { icon: Users2, title: 'Same Crew, Start to Finish', desc: "The painters who walk your property on day one are the same ones signing off on the final coat." },
  { icon: MessageSquare, title: 'Real Communication', desc: "No mystery updates — you know what's happening on your project every day it's active." },
  { icon: Sparkles, title: 'Craftsmanship Over Shortcuts', desc: 'Two coats minimum, proper prep every time, premium materials — even when it costs us more.' },
]

const CERTIFICATIONS = [
  { icon: ShieldCheck, label: 'Licensed & Insured' },
  { icon: Award, label: 'EPA Lead-Safe Certified' },
  { icon: Star, label: '4.9 Google Rating' },
  { icon: BadgeCheck, label: '2-Year Workmanship Warranty' },
]

export default function AboutPage() {
  const { company, owner } = siteConfig

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      {/* Hero */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: FOUNDATION.primary }}>
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ fontFamily: FOUNDATION.body, color: '#E8D9BC' }}>
            About Us
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
            The Story Behind {company.name}
          </h1>
          <p className="text-base max-w-xl" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.82)' }}>
            {company.tagline}, serving East Texas since {company.foundedYear}. Here's who we are and how we got here.
          </p>
        </Container>
      </section>

      {/* Milestones */}
      <section className="py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Our History" title="Milestones Along the Way" />
          <div className="space-y-8">
            {MILESTONES.map((m) => (
              <div key={m.title} className="flex gap-5">
                <div className="shrink-0 w-16 text-right">
                  <span className="text-lg font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.accent }}>{m.year}</span>
                </div>
                <div className="pl-5 border-l-2" style={{ borderColor: FOUNDATION.border }}>
                  <h3 className="text-base font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{m.title}</h3>
                  <p className="text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20" style={{ backgroundColor: FOUNDATION.card }}>
        <Container>
          <SectionHeading eyebrow="What We Stand For" title="Our Values" align="center" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border p-5" style={{ backgroundColor: FOUNDATION.bg, borderColor: FOUNDATION.border }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: FOUNDATION.accentSoft }}>
                  <Icon size={18} color={FOUNDATION.accent} />
                </div>
                <h3 className="text-sm font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{title}</h3>
                <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Meet the Team" title="Led By Someone Who Still Picks Up a Brush" />
          <div className="rounded-xl border p-6 flex flex-col sm:flex-row gap-6 items-start" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
            <div className="w-20 h-20 rounded-full shrink-0 flex items-center justify-center text-2xl font-bold" style={{ backgroundColor: FOUNDATION.primary, color: '#fff', fontFamily: FOUNDATION.display }}>
              {owner.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h3 className="text-lg font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{owner.name}</h3>
              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>{owner.title}, {company.name}</p>
              <p className="text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft, lineHeight: 1.7 }}>
                Every crew we send out carries the same standard {owner.name} started with in {company.foundedYear}: show up on time, protect the property like it's your own, and never leave a job half-finished. That's still how we run things today.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section className="py-16 border-t" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {CERTIFICATIONS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={18} color={FOUNDATION.accent} />
                <span className="text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>{label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
