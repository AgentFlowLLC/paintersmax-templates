'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useState, useCallback } from 'react'
import { ShieldCheck, Star, ChevronDown, ArrowRight, Wallet, Phone, Calendar, LogIn, ExternalLink } from 'lucide-react'
import { FOUNDATION, Container, SectionHeading, PrimaryButton, SecondaryButton, TwoCoatRule } from '@/components/sections/FoundationUI'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import ImagePlaceholder from '@/components/services/ImagePlaceholder'
import AITouchpoint from '@/components/shared/AITouchpoint'
import PaintBrandPopup from '@/components/services/PaintBrandPopup'
import { getServiceContent, type ServiceContent } from '@/lib/service-content'
import { getImageById } from '@/lib/image-prompts'
import { siteConfig } from '@/lib/site.config'

// ─── Touchpoint helper ──────────────────────────────────────────────────
function Touchpoint({ content, sectionId, answers, onAnswer }: {
  content: ServiceContent
  sectionId: string
  answers: Record<string, string>
  onAnswer: (id: string, answer: string) => void
}) {
  const tp = content.touchpoints.find(t => t.sectionId === sectionId)
  if (!tp) return null
  return (
    <AITouchpoint
      pageContext={`${content.title} — ${sectionId}`}
      entityName={content.title}
      promptQuestion={tp.prompt}
      promptType={tp.type}
      previousAnswers={answers}
      onAnswer={onAnswer}
      theme={{
        ink: FOUNDATION.ink,
        inkSoft: FOUNDATION.inkSoft,
        primary: FOUNDATION.primary,
        accent: FOUNDATION.accent,
        accentSoft: FOUNDATION.accentSoft,
        card: FOUNDATION.card,
        border: FOUNDATION.border,
        bodyFont: FOUNDATION.body,
      }}
    />
  )
}

// ─── Process Step (BUG FIX: stopPropagation on input) ───────────────────
function ProcessStep({ step, index, content, answers, onAnswer }: {
  step: ServiceContent['process'][0]
  index: number
  content: ServiceContent
  answers: Record<string, string>
  onAnswer: (id: string, answer: string) => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="rounded-xl border p-5 cursor-pointer transition-all duration-300"
      style={{
        borderColor: open ? FOUNDATION.primary : FOUNDATION.border,
        backgroundColor: open ? FOUNDATION.primarySoft : FOUNDATION.card,
      }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex gap-4">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-all duration-300"
          style={{
            backgroundColor: open ? FOUNDATION.primary : FOUNDATION.primarySoft,
            color: open ? '#fff' : FOUNDATION.primary,
            fontFamily: FOUNDATION.display,
            boxShadow: open ? `0 0 12px ${FOUNDATION.primary}40` : 'none',
          }}
        >
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{step.title}</h4>
            <ChevronDown size={16} color={FOUNDATION.inkSoft} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </div>
          <p className="text-xs mt-0.5" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{step.short}</p>
          {open && (
            // BUG FIX: stopPropagation so clicking inside the expanded area
            // (especially the input field) doesn't collapse the card
            <div className="mt-3 pt-3 border-t" style={{ borderColor: FOUNDATION.border }} onClick={e => e.stopPropagation()}>
              <p className="text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink, lineHeight: 1.7 }}>{step.expanded}</p>
              <p className="text-xs mt-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>Typical duration: {step.duration}</p>
              {step.question && (
                <div className="mt-3 p-3 rounded-lg" style={{ backgroundColor: FOUNDATION.accentSoft }}>
                  <p className="text-xs font-semibold mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>We'd love to know:</p>
                  <p className="text-sm font-medium mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>{step.question}</p>
                  <input
                    type="text"
                    placeholder="Type your answer..."
                    className="w-full px-3 py-2 rounded-lg text-sm border focus:outline-none"
                    style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body }}
                    onClick={e => e.stopPropagation()}
                    onKeyDown={e => e.stopPropagation()}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Progressive Wizard ─────────────────────────────────────────────────
function ServiceWizard({ content }: { content: ServiceContent }) {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<Record<string, number | boolean | string>>(() => {
    const init: Record<string, number | boolean | string> = {}
    content.wizard.questions.forEach(q => { init[q.id] = q.default_value ?? 0 })
    return init
  })

  const questions = content.wizard.questions
  const currentQ = questions[step]
  const isLast = step >= questions.length - 1

  const estimate = (() => {
    let total = content.wizard.baseCost
    questions.forEach(q => {
      const v = values[q.id]
      if (q.type === 'stepper' && typeof v === 'number') total += v * q.cost_weight * content.wizard.baseCost * 0.15
      if (q.type === 'toggle' && v === true) total *= (1 + q.cost_weight)
      if (q.type === 'select') total *= (1 + q.cost_weight * 0.1)
    })
    const low = Math.round(total * 0.85 / 50) * 50
    const high = Math.round(total * 1.3 / 50) * 50
    return { low, high }
  })()

  return (
    <div className="rounded-xl border p-6 max-w-xl mx-auto" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
      {/* Progress bar */}
      <div className="flex gap-1.5 mb-6">
        {questions.map((_, i) => (
          <div key={i} className="h-1.5 flex-1 rounded-full transition-colors" style={{ backgroundColor: i <= step ? FOUNDATION.primary : FOUNDATION.border }} />
        ))}
      </div>

      <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
        Step {step + 1} of {questions.length}
      </p>

      {/* Current question with animation feel */}
      {currentQ && (
        <div key={currentQ.id} className="py-4">
          <label className="text-base font-bold block mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{currentQ.label}</label>

          {currentQ.type === 'stepper' && (
            <div className="flex items-center gap-4 justify-center">
              <button onClick={() => setValues(v => ({ ...v, [currentQ.id]: Math.max(0, (v[currentQ.id] as number) - (currentQ.id.includes('sqft') || currentQ.id.includes('linear') ? 50 : 1)) }))} className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-colors hover:bg-gray-50" style={{ borderColor: FOUNDATION.border, color: FOUNDATION.primary }}>−</button>
              <span className="text-2xl font-bold w-20 text-center" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
                {(() => { const v = values[currentQ.id]; return typeof v === 'number' && v >= 1000 ? v.toLocaleString() : String(v) })()}
              </span>
              <button onClick={() => setValues(v => ({ ...v, [currentQ.id]: (v[currentQ.id] as number) + (currentQ.id.includes('sqft') || currentQ.id.includes('linear') ? 50 : 1) }))} className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-colors hover:bg-gray-50" style={{ borderColor: FOUNDATION.border, color: FOUNDATION.primary }}>+</button>
            </div>
          )}

          {currentQ.type === 'toggle' && (
            <div className="flex gap-3 justify-center">
              {[true, false].map(val => (
                <button
                  key={String(val)}
                  onClick={() => setValues(v => ({ ...v, [currentQ.id]: val }))}
                  className="px-8 py-3 rounded-lg text-sm font-semibold border-2 transition-all"
                  style={{
                    borderColor: values[currentQ.id] === val ? FOUNDATION.primary : FOUNDATION.border,
                    backgroundColor: values[currentQ.id] === val ? FOUNDATION.primarySoft : 'transparent',
                    color: FOUNDATION.ink,
                    fontFamily: FOUNDATION.body,
                  }}
                >
                  {val ? 'Yes, include' : 'No, skip'}
                </button>
              ))}
            </div>
          )}

          {currentQ.type === 'select' && (
            <div className="grid grid-cols-2 gap-2">
              {currentQ.options?.map(opt => (
                <button
                  key={opt}
                  onClick={() => setValues(v => ({ ...v, [currentQ.id]: opt }))}
                  className="px-4 py-3 rounded-lg text-sm font-semibold border-2 text-left transition-all"
                  style={{
                    borderColor: values[currentQ.id] === opt ? FOUNDATION.primary : FOUNDATION.border,
                    backgroundColor: values[currentQ.id] === opt ? FOUNDATION.primarySoft : 'transparent',
                    color: FOUNDATION.ink,
                    fontFamily: FOUNDATION.body,
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t" style={{ borderColor: FOUNDATION.border }}>
        <button
          onClick={() => setStep(s => Math.max(0, s - 1))}
          disabled={step === 0}
          className="text-sm font-semibold disabled:opacity-30"
          style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}
        >
          ← Back
        </button>

        <div className="text-center">
          <p className="text-[10px] uppercase tracking-wide" style={{ color: FOUNDATION.inkSoft }}>Running estimate</p>
          <p className="text-lg font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>
            ${estimate.low.toLocaleString()} – ${estimate.high.toLocaleString()}
          </p>
        </div>

        {isLast ? (
          <PrimaryButton className="text-sm">Get My Estimate</PrimaryButton>
        ) : (
          <button
            onClick={() => setStep(s => Math.min(questions.length - 1, s + 1))}
            className="text-sm font-semibold flex items-center gap-1"
            style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}
          >
            Next <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  )
}

// ─── Main Page ──────────────────────────────────────────────────────────
export default function ServicePage() {
  const params = useParams()
  const slug = params.slug as string
  const content = getServiceContent(slug)
  const { company } = siteConfig

  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [activeBrand, setActiveBrand] = useState<string | null>(null)
  const [activeStudioTab, setActiveStudioTab] = useState(0)

  const handleAnswer = useCallback((sectionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [sectionId]: answer }))
  }, [])

  if (!content) {
    return (
      <div>
        <Header />
        <Container className="py-20 text-center">
          <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>Service Not Found</h1>
          <p style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>No service matching &quot;{slug}&quot; exists.</p>
          <Link href="/"><PrimaryButton className="mt-6">Back to Homepage</PrimaryButton></Link>
        </Container>
        <Footer />
      </div>
    )
  }

  const heroImage = getImageById(content.imageIds.hero)
  const galleryImages = content.imageIds.gallery.map(id => getImageById(id)).filter(Boolean)

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ backgroundColor: `var(--fx-primary, ${FOUNDATION.primary})` }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 20% 20%, rgba(156,122,60,0.3), transparent 55%)' }} />
        <Container className="relative py-20 sm:py-28">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck size={16} color={FOUNDATION.accent} />
            <span className="text-xs font-semibold tracking-wide uppercase" style={{ fontFamily: FOUNDATION.body, color: '#E8D9BC' }}>
              Licensed &amp; Insured · Est. {company.foundedYear}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.08] max-w-2xl" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
            {content.tagline}
          </h1>
          <p className="mt-5 text-base sm:text-lg max-w-xl" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.82)' }}>
            {content.heroSubhead}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton className="!bg-white"><span style={{ color: FOUNDATION.primary }}>Get a Free Estimate</span></PrimaryButton>
            <SecondaryButton className="!border-white !text-white">See Our Work</SecondaryButton>
          </div>
          <div className="mt-4">
            <Touchpoint content={content} sectionId="hero" answers={answers} onAnswer={handleAnswer} />
          </div>
        </Container>
      </section>

      {/* ── TRUST BAR ── */}
      <div className="border-y flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
        {content.trustStats.map(stat => (
          <span key={stat} className="flex items-center gap-2 text-xs sm:text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
            <Star size={14} color={`var(--fx-accent, ${FOUNDATION.accent})`} /> {stat}
          </span>
        ))}
      </div>

      {/* ── DESCRIPTION + GALLERY ── */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <SectionHeading eyebrow={content.title} title={content.description.headline} />
              {content.description.paragraphs.map((p, i) => (
                <p key={i} className="text-base mb-4" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft, lineHeight: 1.7 }}>{p}</p>
              ))}
              <Touchpoint content={content} sectionId="description" answers={answers} onAnswer={handleAnswer} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {galleryImages.map(img => img && <ImagePlaceholder key={img.id} image={img} />)}
            </div>
          </div>
        </Container>
      </section>

      {/* ── OUR PROCESS (expandable, BUG FIXED) ── */}
      <section className="py-20" style={{ backgroundColor: FOUNDATION.card }}>
        <Container>
          <SectionHeading eyebrow="Our Process" title="Every Step, Explained" subtitle="Click any step to see what happens, how long it takes, and answer a question that helps us understand your project." />
          <Touchpoint content={content} sectionId="process" answers={answers} onAnswer={handleAnswer} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mt-4">
            {content.process.map((step, i) => <ProcessStep key={step.title} step={step} index={i} content={content} answers={answers} onAnswer={handleAnswer} />)}
          </div>
        </Container>
      </section>

      {/* ── ESTIMATE WIZARD (progressive reveal redesign) ── */}
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow={`${content.title} Estimate`} title="Tell Us About Your Project" align="center" subtitle="One question at a time — your estimate builds as you go." />
          <Touchpoint content={content} sectionId="wizard" answers={answers} onAnswer={handleAnswer} />
          <div className="mt-4">
            <ServiceWizard content={content} />
          </div>
        </Container>
      </section>

      {/* ── COLOR STUDIO (buttons now LIVE) ── */}
      <section className="py-20" style={{ backgroundColor: FOUNDATION.card }}>
        <Container>
          <SectionHeading
            eyebrow="Color Studio"
            title={content.colorStudio.type === 'room' ? 'See It Before You Commit' : 'Find the Home That Looks Like Yours'}
            align="center"
            subtitle={content.colorStudio.type === 'room' ? 'Pick a room type, explore palettes, or upload your own photo.' : 'Pick the closest match to your home, or upload your own photo.'}
          />
          <Touchpoint content={content} sectionId="color-studio" answers={answers} onAnswer={handleAnswer} />
          <div className="flex flex-wrap gap-2 justify-center mb-8 mt-4">
            {content.colorStudio.options.map((opt, i) => (
              <button
                key={opt}
                onClick={() => setActiveStudioTab(i)}
                className="px-4 py-2.5 rounded-full text-sm font-semibold border-2 transition-all"
                style={{
                  borderColor: activeStudioTab === i ? FOUNDATION.primary : FOUNDATION.border,
                  backgroundColor: activeStudioTab === i ? FOUNDATION.primary : 'transparent',
                  color: activeStudioTab === i ? '#fff' : FOUNDATION.ink,
                  fontFamily: FOUNDATION.body,
                }}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
            <div className="aspect-[4/3] rounded-xl overflow-hidden relative" style={{
              background: `linear-gradient(90deg, #c9c2b4 0%, #c9c2b4 48%, ${content.colorStudio.defaultPalette.colors[activeStudioTab % content.colorStudio.defaultPalette.colors.length]} 52%, ${content.colorStudio.defaultPalette.colors[activeStudioTab % content.colorStudio.defaultPalette.colors.length]} 100%)`
            }}>
              <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white -translate-x-1/2" />
              <span className="absolute bottom-3 left-3 bg-black/55 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                {content.colorStudio.options[activeStudioTab]}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
                Suggested for {content.colorStudio.options[activeStudioTab]}: {content.colorStudio.defaultPalette.name}
              </h3>
              <div className="flex gap-3 mb-4">
                {content.colorStudio.defaultPalette.colors.map(c => (
                  <div key={c} className="w-10 h-10 rounded-lg border-2 border-white" style={{ backgroundColor: c, boxShadow: '0 0 0 1px ' + FOUNDATION.border }} />
                ))}
              </div>
              <SecondaryButton>
                <LogIn size={15} /> Upload Your Own Photo (sign in required)
              </SecondaryButton>
            </div>
          </div>
        </Container>
      </section>

      {/* ── PAINT BRANDS (clickable, popup FIXED) ── */}
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Paint Brands" title="Sourced From Names You Trust" align="center" />
          <Touchpoint content={content} sectionId="paint-brands" answers={answers} onAnswer={handleAnswer} />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {['Sherwin-Williams', 'Benjamin Moore', 'Behr', 'Valspar'].map(brand => (
              <div
                key={brand}
                onClick={() => setActiveBrand(brand)}
                className="rounded-xl border p-5 text-center cursor-pointer transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}
              >
                <h4 className="text-sm font-bold mb-2" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{brand}</h4>
                <div className="flex justify-center gap-2">
                  {content.colorStudio.defaultPalette.colors.map((c, i) => (
                    <div key={i} className="w-5 h-5 rounded" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <p className="text-[10px] mt-2 font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>Click for details, sheens & pricing</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <PaintBrandPopup brandName={activeBrand} onClose={() => setActiveBrand(null)} />

      {/* ── FINANCING (redesigned) ── */}
      <section className="py-20" style={{ backgroundColor: FOUNDATION.card }}>
        <Container>
          <SectionHeading eyebrow="Financing" title="Pay Over Time, Not All at Once" subtitle="Spread the cost across monthly payments — no credit impact to check your rate." />
          <Touchpoint content={content} sectionId="financing" answers={answers} onAnswer={handleAnswer} />
          <FinancingCalculator example={content.financingExample} />
        </Container>
      </section>

      {/* ── RESOURCES ── */}
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Resources" title="Helpful Before You Decide" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {content.resources.map(r => (
              <div key={r.title} className="rounded-xl border p-5 transition-all hover:-translate-y-1 hover:shadow-md" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
                <span className="text-2xl mb-3 block">{r.icon}</span>
                <h3 className="text-sm font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{r.title}</h3>
                <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20" style={{ backgroundColor: FOUNDATION.card }}>
        <Container>
          <SectionHeading eyebrow="Common Questions" title={`${content.title} FAQ`} />
          <Touchpoint content={content} sectionId="faq" answers={answers} onAnswer={handleAnswer} />
          <div className="max-w-3xl mt-4">
            {content.faq.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} defaultOpen={i === 0} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── CONVERSATION SUMMARY — everything gathered through touchpoints ── */}
      {Object.keys(answers).length > 0 && (
        <section className="py-16">
          <Container>
            <div className="rounded-2xl border-2 p-8 max-w-2xl mx-auto" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.primary }}>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
                What We've Gathered So Far
              </p>
              <h2 className="text-xl font-bold mb-5" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
                Your {content.title} Conversation
              </h2>
              <div className="space-y-4 mb-6">
                {Object.entries(answers).map(([section, answer]) => (
                  <div key={section} className="pb-4 border-b last:border-b-0" style={{ borderColor: FOUNDATION.border }}>
                    <p className="text-[11px] font-semibold uppercase tracking-wide mb-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
                      {section.split(' — ')[1] || section}
                    </p>
                    <p className="text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>{answer}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
                This is saved for your current visit only right now. Sign in below and it becomes part of your project — visible to you and to {company.name} whenever you come back.
              </p>
            </div>
          </Container>
        </section>
      )}

      {/* ── SIGN-IN CTA ── */}
      <section className="py-20">
        <Container>
          <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: FOUNDATION.accentSoft, border: `1px solid ${FOUNDATION.accent}` }}>
            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>Sign In to Save Your Project</h2>
            <p className="text-sm mb-5 max-w-md mx-auto" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
              Sign in with Google to save your estimate, upload photos, and pick up right where you left off.
            </p>
            <PrimaryButton><LogIn size={16} /> Sign in with Google</PrimaryButton>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}

// ─── FAQ accordion ──────────────────────────────────────────────────────
function FAQItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b py-5 cursor-pointer" style={{ borderColor: FOUNDATION.border }} onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold pr-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{q}</h3>
        <ChevronDown size={18} color={FOUNDATION.inkSoft} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
      </div>
      {open && <p className="mt-3 text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft, lineHeight: 1.7 }}>{a}</p>}
    </div>
  )
}

// ─── Financing Calculator (redesigned) ──────────────────────────────────
function FinancingCalculator({ example }: { example: ServiceContent['financingExample'] }) {
  const [amount, setAmount] = useState(example.amount)
  const [term, setTerm] = useState(example.term)
  const apr = 0.089 // illustrative — real number comes from Wisetack prequalification
  const monthlyRate = apr / 12
  const monthly = Math.round(amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1))
  const totalPaid = monthly * term
  const totalInterest = totalPaid - amount

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6 max-w-4xl mx-auto">
      <div className="rounded-xl border p-6" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
        <div className="mb-5">
          <label className="text-sm font-semibold flex justify-between mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
            Project Cost <span style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>${amount.toLocaleString()}</span>
          </label>
          <input type="range" min={500} max={25000} step={250} value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full accent-[#1C3D5A]" style={{ height: 8 }} />
          <div className="flex justify-between text-[10px] mt-1" style={{ color: FOUNDATION.inkSoft }}>
            <span>$500</span><span>$25,000</span>
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold block mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Payment Term</label>
          <div className="grid grid-cols-4 gap-2">
            {[12, 18, 24, 36].map(t => (
              <button key={t} onClick={() => setTerm(t)} className="py-2.5 rounded-lg text-sm font-semibold border-2 transition-all" style={{ borderColor: term === t ? FOUNDATION.primary : FOUNDATION.border, backgroundColor: term === t ? FOUNDATION.primarySoft : 'transparent', color: FOUNDATION.ink, fontFamily: FOUNDATION.body }}>
                {t} mo
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl p-6" style={{ backgroundColor: FOUNDATION.primary }}>
        <p className="text-xs uppercase tracking-wide font-semibold mb-4" style={{ color: '#E8D9BC' }}>Your Estimated Payment</p>
        <p className="text-4xl font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>${monthly.toLocaleString()}<span className="text-lg opacity-70">/mo</span></p>
        <p className="text-xs mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>over {term} months at {(apr * 100).toFixed(1)}% APR (illustrative)</p>

        <div className="space-y-2 mb-5">
          <div className="flex justify-between text-xs" style={{ color: 'rgba(255,255,255,0.75)' }}>
            <span>Project cost</span><span className="font-bold text-white">${amount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs" style={{ color: 'rgba(255,255,255,0.75)' }}>
            <span>Total interest</span><span className="font-bold text-white">${totalInterest.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs pt-2 border-t" style={{ color: 'rgba(255,255,255,0.75)', borderColor: 'rgba(255,255,255,0.15)' }}>
            <span>Total paid</span><span className="font-bold text-white">${totalPaid.toLocaleString()}</span>
          </div>
        </div>

        <PrimaryButton className="!bg-white w-full justify-center">
          <span style={{ color: FOUNDATION.primary }}>Check My Rate (no credit impact)</span>
        </PrimaryButton>
      </div>
    </div>
  )
}
