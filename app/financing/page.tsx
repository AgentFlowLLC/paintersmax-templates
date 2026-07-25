import type { Metadata } from 'next'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { Container, FOUNDATION, SectionHeading } from '@/components/sections/FoundationUI'
import AmortizationCalculator from '@/components/financing/AmortizationCalculator'
import FinancingFAQAccordion from '@/components/financing/FinancingFAQAccordion'
import { siteConfig } from '@/lib/site.config'
import { Wallet, ShieldCheck, Zap, Calendar } from 'lucide-react'

export const metadata: Metadata = {
  title: `Financing | ${siteConfig.company.name}`,
  description: `Spread the cost of your painting project across monthly payments with ${siteConfig.company.name}. Estimate your payment with our amortization calculator — no credit impact to check your rate.`,
}

const BENEFITS = [
  { icon: Zap, title: 'Fast Prequalification', desc: 'Check your rate in under a minute — no impact to your credit score.' },
  { icon: ShieldCheck, title: 'No Prepayment Penalty', desc: 'Pay off your balance early any time and save on interest.' },
  { icon: Calendar, title: 'Flexible Terms', desc: 'Choose a term from 12 to 36 months to fit your monthly budget.' },
  { icon: Wallet, title: 'No Down Payment Required', desc: 'Finance the full project cost — only a standard scheduling deposit applies.' },
]

export default function FinancingPage() {
  const { company } = siteConfig

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl text-center mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
            Financing
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            Pay Over Time, Not All at Once
          </h1>
          <p className="text-base" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            {company.name} partners with a third-party lender so you can spread your project cost across monthly payments — estimate your payment below.
          </p>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <AmortizationCalculator />
        </Container>
      </section>

      <section className="py-20" style={{ backgroundColor: FOUNDATION.card }}>
        <Container>
          <SectionHeading eyebrow="Why Finance With Us" title="Built to Be Simple" align="center" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border p-5 text-center" style={{ backgroundColor: FOUNDATION.bg, borderColor: FOUNDATION.border }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto" style={{ backgroundColor: FOUNDATION.accentSoft }}>
                  <Icon size={18} color={FOUNDATION.accent} />
                </div>
                <h3 className="text-sm font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{title}</h3>
                <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Common Questions" title="Financing FAQ" align="center" />
          <FinancingFAQAccordion />
        </Container>
      </section>

      <Footer />
    </div>
  )
}
