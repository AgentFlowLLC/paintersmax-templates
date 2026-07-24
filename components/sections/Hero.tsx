'use client'

import { useEffect, useState } from 'react'
import { ShieldCheck, Star } from 'lucide-react'
import { FOUNDATION, PrimaryButton, SecondaryButton } from './FoundationUI'
import { siteConfig } from '@/lib/site.config'

const STATS = [
  { value: 20, suffix: '+', label: 'Years in East Texas' },
  { value: 1400, suffix: '+', label: 'Homes Completed' },
  { value: 4.9, suffix: '', label: 'Average Rating', decimals: 1 },
  { value: 100, suffix: '%', label: 'Satisfaction Guarantee' },
]

function useCountUp(target: number, decimals = 0, duration = 1400) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let raf: number
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return value.toFixed(decimals)
}

function StatCounter({ value, suffix, label, decimals = 0 }: { value: number; suffix: string; label: string; decimals?: number }) {
  const display = useCountUp(value, decimals)
  return (
    <div className="text-center">
      <p className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
        {display}
        {suffix}
      </p>
      <p className="text-xs sm:text-sm mt-1 opacity-80" style={{ fontFamily: FOUNDATION.body, color: '#fff' }}>
        {label}
      </p>
    </div>
  )
}

export default function Hero({ onGetEstimate }: { onGetEstimate?: () => void }) {
  const { company } = siteConfig
  const [connection, setConnection] = useState<'fast' | 'slow'>('fast')

  useEffect(() => {
    // Section 3C — device/connection adaptation. Falls back to 'fast' when
    // the Network Information API isn't available (Safari, most desktop).
    const nav = navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }
    const effectiveType = nav.connection?.effectiveType
    if (nav.connection?.saveData || effectiveType === 'slow-2g' || effectiveType === '2g' || effectiveType === '3g') {
      setConnection('slow')
    }
  }, [])

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: 'var(--fx-primary, ' + FOUNDATION.primary + ')' }}>
      {/* Signature "blueprint line" draw-on animation — a thin line that
          traces itself across the hero on load, evoking established,
          built-to-last credibility rather than a generic gradient. */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.14]"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M -20 550 L 260 550 L 260 260 L 620 260 L 620 420 L 980 420 L 980 120 L 1240 120"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeDasharray="2400"
          strokeDashoffset="2400"
          style={{ animation: 'blueprintDraw 2.6s ease-out forwards 0.2s' }}
        />
        <style>{`@keyframes blueprintDraw { to { stroke-dashoffset: 0; } }`}</style>
      </svg>

      {/* Backdrop treatment — video for fast connections, static gradient
          image-plate for slow ones, per Section 3C. Using a gradient plate
          here since no client video asset is uploaded yet for this demo. */}
      <div
        className="absolute inset-0"
        style={{
          background: connection === 'fast'
            ? 'radial-gradient(ellipse at 20% 20%, color-mix(in srgb, var(--fx-accent, ' + FOUNDATION.accent + ') 35%, transparent), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(255,255,255,0.08), transparent 50%)'
            : 'none',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="flex items-center gap-2 mb-6">
          <ShieldCheck size={16} color={`var(--fx-accent, ${FOUNDATION.accent})`} />
          <span className="text-xs font-semibold tracking-wide uppercase" style={{ fontFamily: FOUNDATION.body, color: '#E8D9BC' }}>
            Licensed &amp; Insured · Est. {company.foundedYear}
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold leading-[1.05] max-w-3xl" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
          {company.tagline}
        </h1>
        <p className="mt-5 text-base sm:text-lg max-w-xl" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.82)' }}>
          Two coats minimum, premium materials only, and a crew that's been trusted across East Texas for over two decades.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <PrimaryButton onClick={onGetEstimate} className="!bg-white" >
            <span style={{ color: FOUNDATION.primary }}>Get a Free Estimate</span>
          </PrimaryButton>
          <SecondaryButton className="!border-white !text-white">
            See Our Work
          </SecondaryButton>
        </div>

        <div className="mt-4 flex items-center gap-1.5">
          {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#E8D9BC" color="#E8D9BC" />)}
          <span className="text-xs ml-1" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.75)' }}>
            4.9 from 340+ Google reviews
          </span>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/15">
          {STATS.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} decimals={s.decimals} />
          ))}
        </div>
      </div>
    </section>
  )
}
