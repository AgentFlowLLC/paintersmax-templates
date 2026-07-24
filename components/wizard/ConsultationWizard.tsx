'use client'

import { useState, useEffect, useRef } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  Home,
  Building2,
  Landmark,
  CheckCircle2,
  Shield,
  Lock,
  Mail,
  Phone,
  ChevronDown,
  Loader2,
} from 'lucide-react'

// ── Types ──────────────────────────────────────────────────────────────────────
type Archetype = 'historic-manor' | 'luxury-residential' | 'commercial-space' | null

type Substrate = 'historic-wood' | 'porous-brick' | 'drywall'

type WizardData = {
  archetype: Archetype
  squareFootage: number
  stories: number
  substrates: Substrate[]
  name: string
  email: string
  phone: string
  saveEmail: string
}

const TICKER_MESSAGES = [
  'Analyzing local climate weathering indices...',
  'Cross-referencing East Texas humidity data...',
  'Evaluating substrate porosity coefficients...',
  'Calculating material volume requirements...',
  'Applying Spring Hill microclimate corrections...',
  'Benchmarking against regional labor indexes...',
  'Validating paint adhesion compatibility matrix...',
  'Locking your custom Rose City price bracket...',
]

const ARCHETYPES = [
  {
    id: 'historic-manor' as Archetype,
    icon: Landmark,
    label: 'Historic Manor',
    description: 'Pre-1970 architecture, historic districts, traditional exteriors',
    tagline: 'Colonial · Craftsman · Victorian',
  },
  {
    id: 'luxury-residential' as Archetype,
    icon: Home,
    label: 'Luxury Residential',
    description: 'Modern construction, premium finishes, custom specifications',
    tagline: 'Contemporary · Estate · Custom Build',
  },
  {
    id: 'commercial-space' as Archetype,
    icon: Building2,
    label: 'Commercial Space',
    description: 'Office buildings, retail facades, industrial facilities',
    tagline: 'Retail · Office · Industrial',
  },
]

const SUBSTRATES: { id: Substrate; label: string; description: string }[] = [
  { id: 'historic-wood', label: 'Historic Wood Siding', description: 'Requires oil-bond primer, extended cure times' },
  { id: 'porous-brick', label: 'Porous Brick / Masonry', description: 'Needs elastomeric sealer, moisture barrier' },
  { id: 'drywall', label: 'Drywall / Modern Stucco', description: 'Standard prep, fastest application track' },
]

const STEP_LABELS = ['Archetype', 'Property Details', 'Your Estimate']

// ── Component ──────────────────────────────────────────────────────────────────
export default function ConsultationWizard() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<WizardData>({
    archetype: null,
    squareFootage: 2500,
    stories: 2,
    substrates: [],
    name: '',
    email: '',
    phone: '',
    saveEmail: '',
  })

  // Step 3: loading ticker
  const [tickerIdx, setTickerIdx] = useState(0)
  const [loading, setLoading] = useState(false)
  const [loadingDone, setLoadingDone] = useState(false)
  const tickerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [saveMode, setSaveMode] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (step === 3) {
      setLoading(true)
      setLoadingDone(false)
      setTickerIdx(0)
      let i = 0
      tickerRef.current = setInterval(() => {
        i++
        setTickerIdx(i)
        if (i >= TICKER_MESSAGES.length) {
          clearInterval(tickerRef.current!)
          setLoading(false)
          setLoadingDone(true)
        }
      }, 600)
    }
    return () => {
      if (tickerRef.current) clearInterval(tickerRef.current)
    }
  }, [step])

  const toggleSubstrate = (id: Substrate) => {
    setData((prev) => ({
      ...prev,
      substrates: prev.substrates.includes(id)
        ? prev.substrates.filter((s) => s !== id)
        : [...prev.substrates, id],
    }))
  }

  const priceMin = Math.round(data.squareFootage * 1.2 + data.stories * 400)
  const priceMax = Math.round(data.squareFootage * 2.1 + data.stories * 700)

  return (
    <div className="min-h-screen bg-[#FAFAF7] py-12 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-10 bg-[#9C7A3C]" />
            <span className="text-[#9C7A3C] text-xs font-semibold tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-inter)' }}>
              Rose City Consultation
            </span>
            <div className="h-px w-10 bg-[#9C7A3C]" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#14293E] mb-3" style={{ fontFamily: 'var(--font-fraunces)' }}>
            The Tyler Rose City Consultation Wizard
          </h1>
          <p className="text-[#64707C] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
            Unlock your custom Rose City Price Bracket in under 3 minutes — completely free.
          </p>
        </div>

        {/* Progress steps */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1
            const isComplete = step > stepNum
            const isActive = step === stepNum
            return (
              <div key={label} className="flex items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                    style={{
                      backgroundColor: isComplete ? '#1C3D5A' : isActive ? '#1C3D5A' : '#E3E0D8',
                      color: isComplete || isActive ? '#FAFAF7' : '#64707C',
                      border: isActive ? '2px solid #9C7A3C' : '2px solid transparent',
                      fontFamily: 'var(--font-inter)',
                    }}
                  >
                    {isComplete ? <CheckCircle2 size={16} /> : stepNum}
                  </div>
                  <span className="text-xs hidden sm:block" style={{ color: isActive ? '#1C3D5A' : '#64707C', fontWeight: isActive ? 600 : 400, fontFamily: 'var(--font-inter)' }}>
                    {label}
                  </span>
                </div>
                {idx < STEP_LABELS.length - 1 && (
                  <div className="w-16 sm:w-24 h-px mx-2 mb-5 transition-all duration-500" style={{ backgroundColor: step > stepNum ? '#1C3D5A' : '#E3E0D8' }} />
                )}
              </div>
            )
          })}
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-xl border border-[#E3E0D8] overflow-hidden">

          {/* Step 1: Archetype */}
          {step === 1 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-[#14293E] mb-2" style={{ fontFamily: 'var(--font-fraunces)' }}>
                What type of property are we transforming?
              </h2>
              <p className="text-[#64707C] text-sm mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
                Select the archetype that best describes your property. This shapes our substrate analysis and pricing track.
              </p>

              <div className="grid grid-cols-1 gap-4 mb-8">
                {ARCHETYPES.map(({ id, icon: Icon, label, description, tagline }) => {
                  const selected = data.archetype === id
                  return (
                    <button
                      key={id}
                      onClick={() => setData((prev) => ({ ...prev, archetype: id }))}
                      className="group relative flex items-center gap-5 p-5 rounded-lg border-2 text-left transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md"
                      style={{
                        borderColor: selected ? '#1C3D5A' : '#E3E0D8',
                        backgroundColor: selected ? '#1C3D5A' : 'white',
                      }}
                    >
                      <div
                        className="flex-shrink-0 w-14 h-14 rounded-lg flex items-center justify-center transition-all duration-300"
                        style={{ backgroundColor: selected ? '#FAFAF7' : '#F3ECE0' }}
                      >
                        <Icon size={26} color={selected ? '#1C3D5A' : '#64707C'} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-base mb-1" style={{ color: selected ? '#FAFAF7' : '#1B2B3A', fontFamily: 'var(--font-fraunces)' }}>
                          {label}
                        </div>
                        <div className="text-sm mb-1" style={{ color: selected ? '#FAFAF7/80' : '#64707C', fontFamily: 'var(--font-inter)', opacity: selected ? 0.8 : 1 }}>
                          {description}
                        </div>
                        <div className="text-xs font-medium" style={{ color: selected ? '#9C7A3C' : '#9C7A3C', fontFamily: 'var(--font-inter)' }}>
                          {tagline}
                        </div>
                      </div>
                      {selected && (
                        <CheckCircle2 size={22} color="#9C7A3C" className="flex-shrink-0" />
                      )}
                    </button>
                  )
                })}
              </div>

              <button
                disabled={!data.archetype}
                onClick={() => setStep(2)}
                className="w-full group flex items-center justify-center gap-3 py-4 rounded-lg font-semibold text-base transition-all duration-300 ease-in-out disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:-translate-y-0.5"
                style={{
                  backgroundColor: data.archetype ? '#1C3D5A' : '#E3E0D8',
                  color: data.archetype ? '#FAFAF7' : '#64707C',
                  fontFamily: 'var(--font-inter)',
                }}
              >
                Continue to Property Details
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}

          {/* Step 2: Property Details */}
          {step === 2 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-[#14293E] mb-2" style={{ fontFamily: 'var(--font-fraunces)' }}>
                Tell us about your property
              </h2>
              <p className="text-[#64707C] text-sm mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
                These details power our Rose City substrate analysis and climate-adjusted pricing model.
              </p>

              {/* Square Footage Slider */}
              <div className="mb-8">
                <label className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-[#1B2B3A] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                    Square Footage — Paintable Surface Area
                  </span>
                  <span className="text-xl font-bold text-[#1C3D5A]" style={{ fontFamily: 'var(--font-fraunces)' }}>
                    {data.squareFootage.toLocaleString()} sq ft
                  </span>
                </label>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={100}
                  value={data.squareFootage}
                  onChange={(e) => setData((prev) => ({ ...prev, squareFootage: +e.target.value }))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-[#64707C] mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
                  <span>500 sq ft</span>
                  <span>10,000 sq ft</span>
                </div>
              </div>

              {/* Stories Slider */}
              <div className="mb-8">
                <label className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-[#1B2B3A] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                    Number of Stories
                  </span>
                  <span className="text-xl font-bold text-[#1C3D5A]" style={{ fontFamily: 'var(--font-fraunces)' }}>
                    {data.stories} {data.stories === 1 ? 'story' : 'stories'}
                  </span>
                </label>
                <div className="flex gap-3">
                  {[1, 2, 3, 4].map((n) => (
                    <button
                      key={n}
                      onClick={() => setData((prev) => ({ ...prev, stories: n }))}
                      className="flex-1 py-3 rounded-lg border-2 text-sm font-bold transition-all duration-300"
                      style={{
                        borderColor: data.stories === n ? '#1C3D5A' : '#E3E0D8',
                        backgroundColor: data.stories === n ? '#1C3D5A' : 'white',
                        color: data.stories === n ? '#FAFAF7' : '#64707C',
                        fontFamily: 'var(--font-inter)',
                      }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Substrate Toggles */}
              <div className="mb-8">
                <p className="font-semibold text-[#1B2B3A] text-sm mb-4" style={{ fontFamily: 'var(--font-inter)' }}>
                  Material Substrate — Select All That Apply
                </p>
                <div className="space-y-3">
                  {SUBSTRATES.map(({ id, label, description }) => {
                    const selected = data.substrates.includes(id)
                    return (
                      <button
                        key={id}
                        onClick={() => toggleSubstrate(id)}
                        className="w-full flex items-center gap-4 p-4 rounded-lg border-2 text-left transition-all duration-300 hover:shadow-sm"
                        style={{
                          borderColor: selected ? '#9C7A3C' : '#E3E0D8',
                          backgroundColor: selected ? '#9C7A3C' : 'white',
                        }}
                      >
                        <div
                          className="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300"
                          style={{ borderColor: selected ? '#FAFAF7' : '#9C7A3C', backgroundColor: selected ? '#FAFAF7' : 'transparent' }}
                        >
                          {selected && <div className="w-2.5 h-2.5 rounded-sm bg-[#9C7A3C]" />}
                        </div>
                        <div>
                          <div className="text-sm font-semibold" style={{ color: selected ? '#FAFAF7' : '#1B2B3A', fontFamily: 'var(--font-inter)' }}>
                            {label}
                          </div>
                          <div className="text-xs" style={{ color: selected ? '#FAFAF7' : '#64707C', opacity: selected ? 0.8 : 1, fontFamily: 'var(--font-inter)' }}>
                            {description}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-2 px-6 py-4 rounded-lg border-2 border-[#E3E0D8] text-[#64707C] font-medium text-sm hover:border-[#1C3D5A] hover:text-[#1C3D5A] transition-all duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 group flex items-center justify-center gap-3 py-4 rounded-lg bg-[#1C3D5A] hover:bg-[#26517A] text-[#FAFAF7] font-semibold text-base transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Unlock My Price Bracket
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Competitor Protection Wall */}
          {step === 3 && (
            <div className="p-8">
              {/* Loading Phase */}
              {loading && (
                <div className="text-center py-8">
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <Loader2 size={28} color="#1C3D5A" className="animate-spin" />
                    <span className="text-lg font-bold text-[#14293E]" style={{ fontFamily: 'var(--font-fraunces)' }}>
                      Rose City Analysis Engine
                    </span>
                  </div>

                  {/* Live ticker */}
                  <div className="bg-[#1C3D5A] rounded-lg p-5 mb-6 text-left">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex gap-1">
                        {[0,1,2].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#9C7A3C] pulse-dot" style={{ animationDelay: `${i*0.3}s` }} />)}
                      </div>
                      <span className="text-[#9C7A3C] text-xs font-mono" style={{ fontFamily: 'var(--font-geist-mono)' }}>HERITAGE_ENGINE v3.1</span>
                    </div>
                    <div className="space-y-2">
                      {TICKER_MESSAGES.slice(0, tickerIdx + 1).map((msg, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 size={14} color="#9C7A3C" />
                          <span className="text-[#FAFAF7]/90 text-sm font-mono" style={{ fontFamily: 'var(--font-geist-mono)' }}>{msg}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-[#E3E0D8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1C3D5A] rounded-full transition-all duration-500"
                      style={{ width: `${((tickerIdx + 1) / TICKER_MESSAGES.length) * 100}%` }}
                    />
                  </div>
                  <p className="text-[#64707C] text-xs mt-2" style={{ fontFamily: 'var(--font-inter)' }}>
                    {Math.round(((tickerIdx + 1) / TICKER_MESSAGES.length) * 100)}% complete
                  </p>
                </div>
              )}

              {/* Reveal Phase */}
              {loadingDone && !saveMode && (
                <div className="fade-in-up">
                  {/* Price bracket banner */}
                  <div className="bg-[#1C3D5A] rounded-xl p-6 mb-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #9C7A3C 0, #9C7A3C 1px, transparent 0, transparent 50%)', backgroundSize: '8px 8px' }} />
                    <div className="relative">
                      <p className="text-[#9C7A3C] text-xs font-semibold tracking-widest uppercase mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                        Your Rose City Price Bracket
                      </p>
                      <div className="text-5xl font-bold text-[#FAFAF7] mb-1" style={{ fontFamily: 'var(--font-fraunces)' }}>
                        ${priceMin.toLocaleString()} – ${priceMax.toLocaleString()}
                      </div>
                      <p className="text-[#FAFAF7]/60 text-xs" style={{ fontFamily: 'var(--font-inter)' }}>
                        Based on {data.squareFootage.toLocaleString()} sq ft · {data.stories} {data.stories === 1 ? 'story' : 'stories'} · {data.archetype?.replace('-', ' ')}
                      </p>
                    </div>
                  </div>

                  {/* Security note */}
                  <div className="flex items-start gap-3 bg-[#F3ECE0] rounded-lg p-4 mb-6 border border-[#E3E0D8]">
                    <Shield size={18} color="#1C3D5A" className="flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-[#64707C] leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
                      <strong className="text-[#14293E]">Competitor Protection Active.</strong> This price bracket is exclusive to you and expires in 48 hours. It will not be shared with any other party or published publicly.
                    </p>
                  </div>

                  <h2 className="text-2xl font-bold text-[#14293E] mb-6" style={{ fontFamily: 'var(--font-fraunces)' }}>
                    Verify &amp; Lock Your Bracket
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-xs font-semibold text-[#64707C] mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-inter)' }}>Full Name</label>
                      <input
                        type="text"
                        placeholder="Margaret T. Harrington"
                        value={data.name}
                        onChange={(e) => setData((prev) => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-3 rounded-lg border-2 border-[#E3E0D8] focus:border-[#1C3D5A] focus:outline-none text-[#1B2B3A] text-sm transition-all duration-300 bg-white"
                        style={{ fontFamily: 'var(--font-inter)' }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#64707C] mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-inter)' }}>Email Address</label>
                      <div className="relative">
                        <Mail size={16} color="#64707C" className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          placeholder="you@email.com"
                          value={data.email}
                          onChange={(e) => setData((prev) => ({ ...prev, email: e.target.value }))}
                          className="w-full pl-11 pr-4 py-3 rounded-lg border-2 border-[#E3E0D8] focus:border-[#1C3D5A] focus:outline-none text-[#1B2B3A] text-sm transition-all duration-300 bg-white"
                          style={{ fontFamily: 'var(--font-inter)' }}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#64707C] mb-2 uppercase tracking-wide" style={{ fontFamily: 'var(--font-inter)' }}>Phone Number</label>
                      <div className="relative">
                        <Phone size={16} color="#64707C" className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="tel"
                          placeholder="(903) 555-0000"
                          value={data.phone}
                          onChange={(e) => setData((prev) => ({ ...prev, phone: e.target.value }))}
                          className="w-full pl-11 pr-4 py-3 rounded-lg border-2 border-[#E3E0D8] focus:border-[#1C3D5A] focus:outline-none text-[#1B2B3A] text-sm transition-all duration-300 bg-white"
                          style={{ fontFamily: 'var(--font-inter)' }}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    className="group w-full flex items-center justify-center gap-3 py-4 rounded-lg bg-[#1C3D5A] hover:bg-[#26517A] text-[#FAFAF7] font-bold text-base transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 mb-4"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    <Lock size={16} />
                    Verify &amp; Unlock Price Bracket Dashboard
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  {/* Soft conversion */}
                  <div className="border-t border-[#E3E0D8] pt-5">
                    <p className="text-center text-xs text-[#64707C] mb-3" style={{ fontFamily: 'var(--font-inter)' }}>
                      Not ready yet?
                    </p>
                    <button
                      onClick={() => setSaveMode(true)}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border-2 border-[#9C7A3C] text-[#9C7A3C] font-semibold text-sm hover:bg-[#9C7A3C]/10 transition-all duration-300"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      <Mail size={16} />
                      Save Progress &amp; Email My Design Profile
                    </button>
                  </div>
                </div>
              )}

              {/* Save Mode */}
              {loadingDone && saveMode && !saved && (
                <div className="fade-in-up">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-[#1C3D5A]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Mail size={28} color="#1C3D5A" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#14293E] mb-2" style={{ fontFamily: 'var(--font-fraunces)' }}>
                      Save Your Design Profile
                    </h2>
                    <p className="text-[#64707C] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                      We&apos;ll email your Rose City consultation summary and price bracket so you can return anytime.
                    </p>
                  </div>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={data.saveEmail}
                    onChange={(e) => setData((prev) => ({ ...prev, saveEmail: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#E3E0D8] focus:border-[#1C3D5A] focus:outline-none text-[#1B2B3A] text-sm mb-4 transition-all duration-300 bg-white"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  />
                  <button
                    onClick={() => setSaved(true)}
                    className="w-full py-4 rounded-lg bg-[#9C7A3C] hover:bg-[#7a5f2e] text-[#FAFAF7] font-bold text-sm transition-all duration-300 hover:shadow-lg mb-3"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    Send My Design Profile
                  </button>
                  <button
                    onClick={() => setSaveMode(false)}
                    className="w-full py-3 rounded-lg text-[#64707C] text-sm hover:text-[#1B2B3A] transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    Back to verification
                  </button>
                </div>
              )}

              {/* Saved confirmation */}
              {saved && (
                <div className="fade-in-up text-center py-8">
                  <div className="w-16 h-16 bg-[#1C3D5A] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={28} color="#FAFAF7" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#14293E] mb-2" style={{ fontFamily: 'var(--font-fraunces)' }}>
                    Profile Saved
                  </h2>
                  <p className="text-[#64707C] text-sm mb-6" style={{ fontFamily: 'var(--font-inter)' }}>
                    Your Rose City Design Profile and price bracket have been sent to <strong className="text-[#1C3D5A]">{data.saveEmail || 'your inbox'}</strong>. Check your email within 5 minutes.
                  </p>
                  <button
                    onClick={() => { setSaved(false); setSaveMode(false) }}
                    className="inline-flex items-center gap-2 bg-[#1C3D5A] text-[#FAFAF7] px-8 py-3 rounded-lg font-semibold text-sm transition-all duration-300 hover:bg-[#26517A]"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    Verify &amp; Unlock Full Dashboard
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {/* Back arrow */}
              {!loading && (
                <div className="mt-4 pt-4 border-t border-[#E3E0D8]">
                  <button
                    onClick={() => { setStep(2); setLoading(false); setLoadingDone(false) }}
                    className="flex items-center gap-2 text-[#64707C] text-sm hover:text-[#1C3D5A] transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    <ArrowLeft size={14} />
                    Edit property details
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Trust micro-bar */}
        <div className="flex items-center justify-center gap-6 mt-8">
          {[
            { icon: Shield, label: 'SSL Secured' },
            { icon: Lock, label: 'Never Sold' },
            { icon: CheckCircle2, label: 'No Obligation' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>
              <Icon size={13} color="#1C3D5A" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
