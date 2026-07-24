'use client'

import { ShieldCheck, Award, Star, PhoneCall, BadgeCheck } from 'lucide-react'
import { FOUNDATION, Container } from './FoundationUI'
import { siteConfig } from '@/lib/site.config'

export default function TrustBar() {
  const { receptionist } = siteConfig

  const badges = [
    { icon: ShieldCheck, label: 'Licensed & Insured' },
    { icon: Award, label: 'BBB Accredited' },
    { icon: Star, label: '4.9 Google Rating' },
    { icon: BadgeCheck, label: '2-Year Workmanship Warranty' },
    // NEW — homeowner-facing trust signal for the AI receptionist feature
    // (Blueprint Section 4E). Framed as availability/convenience, not a
    // tier/pricing message — a homeowner never sees Starter/Pro/Max.
    ...(receptionist.enabled ? [{ icon: PhoneCall, label: 'Always Answered — Day or Night' }] : []),
  ]

  return (
    <div className="border-y" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
      <Container className="py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {badges.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2">
            <Icon size={16} color={`var(--fx-accent, ${FOUNDATION.accent})`} />
            <span className="text-xs sm:text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
              {label}
            </span>
          </div>
        ))}
      </Container>
    </div>
  )
}
