'use client'

import { Phone, Calendar } from 'lucide-react'
import { FOUNDATION, Container, PrimaryButton, SecondaryButton, TwoCoatRule } from './FoundationUI'
import { siteConfig } from '@/lib/site.config'

export default function FinalCTA({ onGetEstimate }: { onGetEstimate?: () => void }) {
  const { company } = siteConfig
  return (
    <section className="py-20 sm:py-28 text-center">
      <Container>
        <div className="flex justify-center mb-5">
          <TwoCoatRule align="center" />
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold max-w-2xl mx-auto leading-tight" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
          Ready to See Your Home Transformed?
        </h2>
        <p className="mt-4 text-base max-w-xl mx-auto" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
          Free, no-pressure estimates — in person or through our instant online wizard.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <PrimaryButton onClick={onGetEstimate}>
            <Calendar size={16} /> Get a Free Estimate
          </PrimaryButton>
          <a href={`tel:${company.phone.replace(/[^0-9]/g, '')}`}>
            <SecondaryButton>
              <Phone size={16} /> {company.phone}
            </SecondaryButton>
          </a>
        </div>
      </Container>
    </section>
  )
}
