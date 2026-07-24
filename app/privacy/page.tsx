'use client'

import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { Container, FOUNDATION } from '@/components/sections/FoundationUI'
import { siteConfig } from '@/lib/site.config'
import { Shield } from 'lucide-react'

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

export default function PrivacyPolicyPage() {
  const { company } = siteConfig

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={22} color={FOUNDATION.accent} />
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
              Privacy Policy
            </p>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            How {company.name} Handles Your Information
          </h1>
          <p className="text-sm mb-10" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            Last updated July 2026. Plain language, on purpose — if anything here is unclear, contact us at {company.email}.
          </p>

          <Clause title="Why We Collect Anything at All">
            <p>
              Everything we ask for on this site exists for one reason: to give you an accurate estimate faster, and to keep you informed once a project is underway. We don't collect data for its own sake, and we don't sell it to anyone.
            </p>
          </Clause>

          <Clause title="What We Collect">
            <p><strong style={{ color: FOUNDATION.ink }}>Project details</strong> — anything you enter into an estimate wizard: room counts, square footage, siding material, service preferences, and similar project-specific answers.</p>
            <p><strong style={{ color: FOUNDATION.ink }}>Conversation content</strong> — if you use one of the "have a question" prompts throughout the site, we keep what you typed and the response you received, so the conversation stays coherent as you continue browsing.</p>
            <p><strong style={{ color: FOUNDATION.ink }}>Photos you upload</strong> — only if you choose to upload a photo of your property for the Color Studio preview tool. This always requires signing in first — we don't accept photo uploads from anonymous visitors.</p>
            <p><strong style={{ color: FOUNDATION.ink }}>Contact information</strong> — only what you choose to give us: name, email, phone, and address, typically provided when requesting an estimate.</p>
            <p><strong style={{ color: FOUNDATION.ink }}>Basic browsing activity</strong> — which pages and services you viewed, so we don't ask you the same question twice in one visit.</p>
          </Clause>

          <Clause title="Where Conversations Actually Go">
            <p>
              When you ask a question through one of the AI-powered prompts on this site, your message is sent to a third-party AI provider to generate a response. Depending on how this business has configured its account, that provider is one of: Anthropic, OpenAI, or Google. We choose one, not all three, for a given deployment — but we want you to know that a third party is involved in generating that specific reply, the same way any AI-assisted chat feature works.
            </p>
          </Clause>

          <Clause title="Anonymous First, Permanent Only If You Choose">
            <p>
              While you're browsing without signing in, everything above is tied to a temporary, anonymous session — not your identity. If you sign in with Google, that session's information becomes part of your account so it's there next time you visit. If you never sign in, it stays temporary and is not retained as a permanent profile.
            </p>
          </Clause>

          <Clause title="Your Rights">
            <p>
              You can ask us at any time what we have on file for you, ask us to correct it, or ask us to delete it. Contact {company.email} for any of these — we'll respond within a reasonable time and won't make you jump through hoops to exercise a right that's yours.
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
