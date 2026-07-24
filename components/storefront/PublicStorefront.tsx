'use client'

import { useState } from 'react'
import {
  ArrowRight,
  MapPin,
  Phone,
  Star,
  Award,
  Shield,
  Brush,
  ChevronDown,
} from 'lucide-react'

type Props = {
  onStartWizard: () => void
}

const SERVICE_CARDS = [
  {
    title: 'Luxury Estates & Modern Manors',
    subtitle: 'Where architecture meets artistry',
    description:
      'From Spring Hill\'s finest showpiece residences to newly constructed modern manors on Lake Cherokee, we apply museum-grade surface preparation and Sherwin-Williams Emerald coatings that endure the East Texas climate for decades.',
    features: ['Historic color consultation', 'Premium oil-bond primer system', '10-year craftsmanship warranty'],
    image: '/images/service-luxury.png',
    accentColor: '#1e3f20',
  },
  {
    title: 'Country Homesteads',
    subtitle: 'Built tough. Finished beautifully.',
    description:
      'Country properties in the Tyler basin face unique challenges — high porous brick, wood siding exposed to pine sap, and relentless humidity. Our Heritage Substrate System is engineered for exactly this terrain.',
    features: ['Porous brick sealing', 'Historic wood siding restoration', 'Moisture-barrier primer'],
    image: '/images/service-country.png',
    accentColor: '#8c2d19',
  },
  {
    title: 'Commercial Infrastructure',
    subtitle: 'Professional presence. Zero downtime.',
    description:
      'Retail facades, office buildings, and industrial facilities across Tyler\'s commercial corridors. We coordinate around your operating hours and deliver results that project authority and attract clientele.',
    features: ['After-hours scheduling', 'Elastomeric coatings', 'ADA-compliant color systems'],
    image: '/images/service-commercial.png',
    accentColor: '#c9a84c',
  },
]

const MAP_PINS = [
  { x: 42, y: 38, label: 'Spring Hill', active: true },
  { x: 61, y: 55, label: 'Oak Forest', active: false },
  { x: 28, y: 67, label: 'Lake Cherokee', active: false },
  { x: 55, y: 30, label: 'Tyler CBD', active: true },
  { x: 70, y: 44, label: 'Judson', active: false },
  { x: 38, y: 58, label: 'Pine Tree', active: false },
]

const STATS = [
  { value: '847+', label: 'Projects Completed' },
  { value: '19', label: 'Years in East Texas' },
  { value: '4.9★', label: 'Google Rating' },
  { value: '100%', label: 'Licensed & Insured' },
]

export default function PublicStorefront({ onStartWizard }: Props) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [hoveredPin, setHoveredPin] = useState<number | null>(null)

  return (
    <main className="bg-[#faf8f5]">
      {/* ── Ticker Banner ── */}
      <div className="bg-[#1e3f20] text-[#faf8f5] py-2 overflow-hidden">
        <div className="flex ticker-track whitespace-nowrap gap-0">
          {[...Array(3)].map((_, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'var(--font-inter)' }}>
              <span className="flex items-center gap-2"><Brush size={10} /><span>Tyler, TX — Serving East Texas Since 2006</span></span>
              <span className="text-[#c9a84c]">✦</span>
              <span>Spring Hill · Oak Forest · Lake Cherokee · Judson · Pine Tree</span>
              <span className="text-[#c9a84c]">✦</span>
              <span>Licensed · Insured · 10-Year Warranty</span>
              <span className="text-[#c9a84c]">✦</span>
              <span>Free Heritage Consultation — Call (903) 234-9876</span>
              <span className="text-[#c9a84c]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Hero Section ── */}
      <section className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden">
        {/* Hero image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/hero-estate.png)' }}
          role="img"
          aria-label="Grand historic estate in Tyler Texas"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#142d16]/60" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #142d16 0%, transparent 55%)' }} />

        {/* Floating badge */}
        <div className="absolute top-8 right-8 hidden md:flex flex-col items-center gap-1 bg-[#faf8f5]/10 backdrop-blur-sm border border-[#faf8f5]/20 rounded-xl p-4">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="#c9a84c" color="#c9a84c" />
            ))}
          </div>
          <span className="text-[#faf8f5] text-xs font-medium" style={{ fontFamily: 'var(--font-inter)' }}>4.9 on Google</span>
          <span className="text-[#c9a84c] text-xs" style={{ fontFamily: 'var(--font-inter)' }}>312 reviews</span>
        </div>

        {/* Hero content */}
        <div className="relative z-10 px-6 md:px-12 lg:px-20 pb-20 pt-32 max-w-5xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs font-semibold tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-inter)' }}>
              Tyler, Texas · Est. 2006
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#faf8f5] leading-[1.05] text-balance mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Shaping the Next Chapter of Tyler&apos;s Beauty
          </h1>

          <p className="text-[#faf8f5]/80 text-lg md:text-xl leading-relaxed max-w-2xl mb-10" style={{ fontFamily: 'var(--font-inter)' }}>
            East Texas architecture carries a soul born of longleaf pine, red-clay soil, and generations of proud craftsmanship. We honor that legacy — one brushstroke at a time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onStartWizard}
              className="group inline-flex items-center gap-3 bg-[#1e3f20] hover:bg-[#2d5c30] text-[#faf8f5] px-8 py-4 rounded-sm font-semibold text-base transition-all duration-300 ease-in-out hover:shadow-xl hover:shadow-[#1e3f20]/40 hover:-translate-y-0.5"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Begin Your Heritage Consultation
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href="tel:9032349876"
              className="inline-flex items-center gap-3 border border-[#faf8f5]/40 hover:border-[#faf8f5] text-[#faf8f5] px-8 py-4 rounded-sm font-medium text-base transition-all duration-300 ease-in-out hover:bg-[#faf8f5]/10"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              <Phone size={18} />
              (903) 234-9876
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#faf8f5]/50">
          <span className="text-xs tracking-widest uppercase" style={{ fontFamily: 'var(--font-inter)' }}>Explore</span>
          <ChevronDown size={16} className="animate-bounce" />
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[#1e3f20] py-8 border-b-4 border-[#8c2d19]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]" style={{ fontFamily: 'var(--font-playfair)' }}>
                {stat.value}
              </div>
              <div className="text-[#faf8f5]/70 text-sm mt-1 tracking-wide" style={{ fontFamily: 'var(--font-inter)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Service Track Cards ── */}
      <section className="py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-[#8c2d19]" />
            <span className="text-[#8c2d19] text-xs font-semibold tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-inter)' }}>
              Our Service Tracks
            </span>
            <div className="h-px w-12 bg-[#8c2d19]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#142d16] text-balance" style={{ fontFamily: 'var(--font-playfair)' }}>
            Precision Crafted for Every Property Type
          </h2>
          <p className="text-[#7a7268] mt-4 max-w-xl mx-auto text-base leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
            Three distinct service tracks engineered for the unique demands of East Texas properties — each backed by our Heritage Guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_CARDS.map((card, idx) => (
            <div
              key={card.title}
              className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-2 cursor-pointer border border-[#e4ddd1]"
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${card.accentColor}cc 0%, transparent 60%)` }} />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: card.accentColor, fontFamily: 'var(--font-inter)' }}>
                  {card.subtitle}
                </p>
                <h3 className="text-xl font-bold text-[#2c2c2c] mb-3 leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
                  {card.title}
                </h3>
                <p className="text-[#7a7268] text-sm leading-relaxed mb-5" style={{ fontFamily: 'var(--font-inter)' }}>
                  {card.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {card.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-[#4a4a4a]" style={{ fontFamily: 'var(--font-inter)' }}>
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: card.accentColor }} />
                      {feat}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={onStartWizard}
                  className="w-full py-3 rounded-sm text-sm font-semibold transition-all duration-300 ease-in-out"
                  style={{
                    backgroundColor: hoveredCard === idx ? card.accentColor : 'transparent',
                    color: hoveredCard === idx ? '#faf8f5' : card.accentColor,
                    border: `1.5px solid ${card.accentColor}`,
                    fontFamily: 'var(--font-inter)',
                  }}
                >
                  Get a Free Estimate
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <section className="bg-[#f0ece4] py-12 border-y border-[#e4ddd1]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Fully Licensed & Insured', body: 'Texas contractor license #TX-2006-PNT. $2M general liability. Workers\' comp on every crew member.' },
              { icon: Award, title: '10-Year Rose City Warranty', body: 'Our finish work is guaranteed against peeling, cracking, and fading for a full decade — in writing.' },
              { icon: Star, title: '4.9-Star Google Reputation', body: '312 verified reviews from Tyler homeowners and property managers. No incentivized reviews — ever.' },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1e3f20] flex items-center justify-center mt-0.5">
                  <Icon size={18} color="#faf8f5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#142d16] text-base mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>{title}</h4>
                  <p className="text-sm text-[#7a7268] leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Map Section ── */}
      <section className="py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#8c2d19]" />
              <span className="text-[#8c2d19] text-xs font-semibold tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-inter)' }}>
                Our Coverage Area
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#142d16] mb-6 text-balance" style={{ fontFamily: 'var(--font-playfair)' }}>
              Deep Roots Across the Tyler Basin
            </h2>
            <p className="text-[#7a7268] leading-relaxed mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
              We maintain active crews across the greater Tyler metro — from the historic districts near downtown to the lakeside estates at Lake Cherokee and the country properties stretching toward Marshall.
            </p>
            <div className="space-y-3">
              {MAP_PINS.map((pin) => (
                <div key={pin.label} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: pin.active ? '#1e3f20' : '#e4ddd1' }}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pin.active ? '#c9a84c' : '#7a7268' }} />
                  </div>
                  <span className="text-sm" style={{ color: pin.active ? '#2c2c2c' : '#7a7268', fontFamily: 'var(--font-inter)', fontWeight: pin.active ? 600 : 400 }}>
                    {pin.label}
                    {pin.active && <span className="ml-2 text-xs text-[#1e3f20] font-medium bg-[#1e3f20]/10 px-2 py-0.5 rounded-full">Active Crew</span>}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={onStartWizard}
              className="mt-10 group inline-flex items-center gap-3 bg-[#8c2d19] hover:bg-[#631f11] text-[#faf8f5] px-8 py-4 rounded-sm font-semibold text-sm transition-all duration-300 ease-in-out hover:shadow-xl hover:shadow-[#8c2d19]/30 hover:-translate-y-0.5"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Check Availability in Your Area
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Custom Map Canvas */}
          <div className="relative rounded-xl overflow-hidden border-2 border-[#e4ddd1] shadow-lg" style={{ minHeight: '420px' }}>
            {/* Map base */}
            <div className="absolute inset-0" style={{ backgroundColor: '#2c3e25' }}>
              {/* Road grid */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
                {/* Major roads */}
                <line x1="0" y1="160" x2="400" y2="160" stroke="#3d5540" strokeWidth="6" />
                <line x1="0" y1="240" x2="400" y2="240" stroke="#3d5540" strokeWidth="4" />
                <line x1="120" y1="0" x2="120" y2="400" stroke="#3d5540" strokeWidth="6" />
                <line x1="240" y1="0" x2="240" y2="400" stroke="#3d5540" strokeWidth="4" />
                <line x1="320" y1="0" x2="320" y2="400" stroke="#3d5540" strokeWidth="3" />
                {/* Highway */}
                <line x1="0" y1="200" x2="400" y2="200" stroke="#4a6344" strokeWidth="9" strokeDasharray="0" />
                <line x1="180" y1="0" x2="180" y2="400" stroke="#4a6344" strokeWidth="9" />
                {/* Minor roads */}
                <line x1="60" y1="0" x2="60" y2="400" stroke="#364f38" strokeWidth="2" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="#364f38" strokeWidth="2" />
                <line x1="0" y1="300" x2="400" y2="300" stroke="#364f38" strokeWidth="2" />
                {/* Lake (bottom-left) */}
                <ellipse cx="100" cy="300" rx="55" ry="40" fill="#1a3045" opacity="0.8" />
                <text x="100" y="305" textAnchor="middle" fill="#4a8aaa" fontSize="8" fontFamily="sans-serif">Lake Cherokee</text>
                {/* Forest patches */}
                <rect x="260" y="40" width="120" height="80" rx="4" fill="#243d26" />
                <rect x="0" y="320" width="80" height="80" rx="4" fill="#243d26" />
                <rect x="330" y="280" width="70" height="80" rx="4" fill="#243d26" />
                {/* City blocks */}
                <rect x="130" y="170" width="30" height="20" rx="2" fill="#3a4f3b" />
                <rect x="168" y="170" width="30" height="20" rx="2" fill="#3a4f3b" />
                <rect x="130" y="210" width="30" height="20" rx="2" fill="#3a4f3b" />
                <rect x="168" y="210" width="30" height="20" rx="2" fill="#3a4f3b" />
                {/* Labels */}
                <text x="155" y="196" textAnchor="middle" fill="#c9a84c" fontSize="7" fontFamily="sans-serif" fontWeight="bold">DOWNTOWN</text>
                <text x="155" y="204" textAnchor="middle" fill="#c9a84c" fontSize="6" fontFamily="sans-serif">LONGVIEW</text>
              </svg>

              {/* Map Pins */}
              {MAP_PINS.map((pin, idx) => (
                <div
                  key={pin.label}
                  className="absolute group cursor-pointer"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%, -100%)' }}
                  onMouseEnter={() => setHoveredPin(idx)}
                  onMouseLeave={() => setHoveredPin(null)}
                >
                  <div className={`pin-bounce flex flex-col items-center`} style={{ animationDelay: `${idx * 0.4}s` }}>
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-full shadow-lg border-2 transition-transform duration-300 hover:scale-125"
                      style={{
                        backgroundColor: pin.active ? '#1e3f20' : '#8c2d19',
                        borderColor: pin.active ? '#c9a84c' : '#faf8f5',
                      }}
                    >
                      <MapPin size={14} color="#faf8f5" fill="none" />
                    </div>
                    <div className="w-0.5 h-3 bg-[#faf8f5]/50" />
                  </div>
                  {/* Tooltip */}
                  {hoveredPin === idx && (
                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-[#faf8f5] text-[#2c2c2c] text-xs font-medium px-3 py-1.5 rounded shadow-lg whitespace-nowrap z-10" style={{ fontFamily: 'var(--font-inter)' }}>
                      {pin.label}
                      {pin.active && <span className="ml-1.5 text-[#1e3f20]">● Active</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Map legend */}
            <div className="absolute bottom-4 right-4 bg-[#faf8f5]/95 rounded-lg p-3 text-xs shadow" style={{ fontFamily: 'var(--font-inter)' }}>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-3 h-3 rounded-full bg-[#1e3f20] border border-[#c9a84c]" />
                <span className="text-[#2c2c2c] font-medium">Active Crew Location</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#8c2d19] border border-[#faf8f5]" />
                <span className="text-[#7a7268]">Service Zone</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Footer Band ── */}
      <section className="bg-[#142d16] py-20 px-6 text-center border-t-4 border-[#8c2d19]">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="#c9a84c" color="#c9a84c" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-3xl font-medium text-[#faf8f5] mb-4 italic text-balance" style={{ fontFamily: 'var(--font-playfair)' }}>
            &ldquo;They didn&apos;t just paint our house — they restored its dignity.&rdquo;
          </blockquote>
          <p className="text-[#c9a84c] text-sm mb-10" style={{ fontFamily: 'var(--font-inter)' }}>— Margaret T., Spring Hill Estate · Jun 2025</p>
          <button
            onClick={onStartWizard}
            className="group inline-flex items-center gap-3 bg-[#8c2d19] hover:bg-[#b03a22] text-[#faf8f5] px-10 py-5 rounded-sm font-bold text-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-[#8c2d19]/50 hover:-translate-y-1"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Begin Your Heritage Consultation — Free
            <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <p className="text-[#faf8f5]/40 text-xs mt-4" style={{ fontFamily: 'var(--font-inter)' }}>No obligation. Unlock your custom price bracket in under 3 minutes.</p>
        </div>
      </section>
    </main>
  )
}
