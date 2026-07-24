'use client'

import { Users, ShieldCheck, Brush, PaintBucket, Sparkles, ClipboardCheck, CreditCard } from 'lucide-react'
import { FOUNDATION, Container, SectionHeading } from './FoundationUI'

const STEPS = [
  { icon: Users, title: 'Dedicated Crew', desc: 'The same lead painter and crew from walkthrough to final coat — not a rotating cast.' },
  { icon: ShieldCheck, title: 'Prep & Masking', desc: 'Full surface prep, repair, and masking before a single drop of paint opens.' },
  { icon: PaintBucket, title: 'Two-Coat Application', desc: 'Premium, low-VOC materials, two coats minimum, no exceptions.' },
  { icon: Sparkles, title: 'Daily Cleanup', desc: 'Job site cleaned and secured at the end of every single day, not just the last one.' },
  { icon: ClipboardCheck, title: 'Final Punchlist', desc: 'A walkthrough with you, not just us — nothing is "done" until you sign off.' },
  { icon: CreditCard, title: 'Simple Payment', desc: 'Deposit to start, balance on completion — financing available, no surprises.' },
]

export default function WhyUsProcess() {
  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: FOUNDATION.card }}>
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="Why Homeowners and Property Managers Both Call Us Back"
          subtitle="Twenty years of the same six steps, on every job, regardless of size."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <div className="shrink-0">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: FOUNDATION.primary, color: '#fff', fontFamily: FOUNDATION.display }}>
                  {i + 1}
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{step.title}</h3>
                <p className="text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
