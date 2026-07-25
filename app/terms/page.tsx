import type { Metadata } from 'next'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { Container, FOUNDATION } from '@/components/sections/FoundationUI'
import { siteConfig } from '@/lib/site.config'
import { FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: `Terms of Service | ${siteConfig.company.name}`,
  description: `The terms that govern using ${siteConfig.company.name}'s website and services.`,
}

function Clause({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{title}</h2>
      <div className="text-sm space-y-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft, lineHeight: 1.7 }}>
        {children}
      </div>
    </div>
  )
}

export default function TermsOfServicePage() {
  const { company } = siteConfig

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="flex items-center gap-3 mb-2">
            <FileText size={22} color={FOUNDATION.accent} />
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
              Terms of Service
            </p>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            Using {company.name}'s Site and Services
          </h1>
          <p className="text-sm mb-10" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            Last updated July 2026. Plain language, on purpose — if anything here is unclear, contact us at {company.email}.
          </p>

          <Clause title="Agreement to Terms">
            <p>
              By using this website or requesting an estimate, consultation, or project through {company.name}, you agree to these terms. If you don't agree, please don't use the site or our services.
            </p>
          </Clause>

          <Clause title="Estimates Are Not Contracts">
            <p>
              Anything generated through the estimate wizard, cost calculator, or an AI-powered conversation on this site is a preliminary, non-binding range based on the information you provide. A final price is only set after an in-person or virtual walkthrough and a signed work agreement.
            </p>
          </Clause>

          <Clause title="Scheduling and Deposits">
            <p>
              Projects are scheduled on a first-confirmed basis. A deposit may be required to reserve your project on our calendar; the remaining balance is due on completion unless otherwise agreed in writing, or per the terms of a financing plan you've been approved for.
            </p>
          </Clause>

          <Clause title="Site Content and Accounts">
            <p>
              Content on this site — service descriptions, pricing ranges, and imagery — is provided for informational purposes and may change without notice. If you create an account (as a customer or through the Owner Portal), you're responsible for keeping your login credentials secure and for activity under your account.
            </p>
          </Clause>

          <Clause title="AI-Powered Features">
            <p>
              Some features on this site (estimate assistance, chat prompts, and similar tools) use a third-party AI provider to generate responses. These responses are informational and don't replace a walkthrough or a signed agreement — always confirm project-specific details with us directly.
            </p>
          </Clause>

          <Clause title="Limitation of Liability">
            <p>
              We aren't liable for indirect or incidental damages arising from your use of this site. Our liability for any completed project is governed by the signed work agreement for that project, not by anything shown on this website.
            </p>
          </Clause>

          <Clause title="Changes to These Terms">
            <p>
              We may update these terms from time to time. Continued use of the site after a change means you accept the updated terms.
            </p>
          </Clause>

          <Clause title="Questions">
            <p>
              This policy covers the essentials in plain language rather than dense legal text. If something here doesn't answer your question, reach out directly — {company.phone} or {company.email} — and a real person will answer, not a form response.
            </p>
          </Clause>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
