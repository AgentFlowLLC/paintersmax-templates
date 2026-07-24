'use client'

import { useState } from 'react'
import { X, ExternalLink } from 'lucide-react'
import { FOUNDATION } from '@/components/sections/FoundationUI'

interface BrandData {
  name: string
  tag: string
  overview: string
  priceRange: string
  links: { label: string; url: string }[]
}

const BRAND_DATA: Record<string, BrandData> = {
  'Sherwin-Williams': {
    name: 'Sherwin-Williams', tag: 'Since 1866',
    overview: "America's most trusted paint brand, known for rich, saturated color and strong hide-in-one-coat performance. Our house standard for most residential and commercial projects.",
    priceRange: '$45–$80/gal retail (contractor pricing lower)',
    links: [{ label: 'Sherwin-Williams.com', url: 'https://www.sherwin-williams.com' }, { label: 'Find a Store', url: 'https://www.sherwin-williams.com/store-locator' }],
  },
  'Benjamin Moore': {
    name: 'Benjamin Moore', tag: 'Since 1883',
    overview: "Prized by designers for nuanced, sophisticated color development. The Aura and Regal lines are especially popular for interior work where color accuracy matters most.",
    priceRange: '$55–$90/gal retail',
    links: [{ label: 'BenjaminMoore.com', url: 'https://www.benjaminmoore.com' }, { label: 'Find a Dealer', url: 'https://www.benjaminmoore.com/store-locator' }],
  },
  'Behr': {
    name: 'Behr', tag: 'Home Depot Exclusive',
    overview: "Competitively priced with strong all-weather exterior formulas. A solid mid-range choice, especially for larger exterior projects where materials cost adds up fast.",
    priceRange: '$30–$55/gal at Home Depot',
    links: [{ label: 'Shop at Home Depot', url: 'https://www.homedepot.com/b/Paint/Behr/N-5yc1vZar2dZ5nh' }],
  },
  'Valspar': {
    name: 'Valspar', tag: "Available at Lowe's",
    overview: "Durable exterior lines and a broad, accessible color library. A dependable value option without sacrificing weather resistance.",
    priceRange: "$28–$50/gal at Lowe's",
    links: [{ label: "Shop at Lowe's", url: 'https://www.lowes.com/b/Paint/Valspar' }],
  },
}

const SHEEN_GUIDE = [
  { name: 'Flat / Matte', desc: 'Low-traffic walls, ceilings — hides imperfections best', rooms: 'Bedrooms, ceilings' },
  { name: 'Eggshell', desc: 'Soft, most common choice for living spaces', rooms: 'Living rooms, bedrooms, dining rooms' },
  { name: 'Satin', desc: 'Washable with subtle shine, resists moisture', rooms: 'Kitchens, bathrooms, hallways' },
  { name: 'Semi-Gloss', desc: 'Durable, easy to wipe — the trim standard', rooms: 'Trim, doors, cabinets, baseboards' },
]

export default function PaintBrandPopup({ brandName, onClose }: { brandName: string | null; onClose: () => void }) {
  if (!brandName) return null
  const brand = BRAND_DATA[brandName]
  if (!brand) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5" style={{ backgroundColor: 'rgba(20,25,30,0.55)' }} onClick={onClose}>
      <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl" style={{ backgroundColor: FOUNDATION.card }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="p-6 relative" style={{ backgroundColor: FOUNDATION.primary }}>
          <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
            <X size={14} color="#fff" />
          </button>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: '#E8D9BC' }}>{brand.tag}</p>
          <h3 className="text-xl font-bold" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>{brand.name}</h3>
        </div>

        <div className="p-6 space-y-6">
          {/* Overview */}
          <p className="text-sm leading-relaxed" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{brand.overview}</p>

          {/* Price Range */}
          <div className="rounded-lg p-4" style={{ backgroundColor: FOUNDATION.primarySoft }}>
            <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: FOUNDATION.primary }}>Local Price Range</p>
            <p className="text-base font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{brand.priceRange}</p>
          </div>

          {/* Sheen Guide */}
          <div>
            <h4 className="text-sm font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>Sheen Guide</h4>
            <div className="grid grid-cols-2 gap-2">
              {SHEEN_GUIDE.map(s => (
                <div key={s.name} className="rounded-lg border p-3" style={{ borderColor: FOUNDATION.border }}>
                  <p className="text-xs font-bold mb-0.5" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>{s.name}</p>
                  <p className="text-[11px]" style={{ color: FOUNDATION.inkSoft }}>{s.desc}</p>
                  <p className="text-[10px] mt-1 font-semibold" style={{ color: FOUNDATION.accent }}>Best for: {s.rooms}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Oil vs Latex */}
          <div>
            <h4 className="text-sm font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>Oil-Based vs. Latex</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg p-3" style={{ backgroundColor: FOUNDATION.bg }}>
                <p className="text-xs font-bold mb-1" style={{ color: FOUNDATION.ink }}>Latex (Water-Based)</p>
                <p className="text-[11px]" style={{ color: FOUNDATION.inkSoft }}>Fast drying, low odor, easy cleanup, lower VOC. Our default for nearly every job.</p>
              </div>
              <div className="rounded-lg p-3" style={{ backgroundColor: FOUNDATION.bg }}>
                <p className="text-xs font-bold mb-1" style={{ color: FOUNDATION.ink }}>Oil-Based (Alkyd)</p>
                <p className="text-[11px]" style={{ color: FOUNDATION.inkSoft }}>Harder, smoother finish, but slow-drying with strong fumes. Used selectively on high-wear trim.</p>
              </div>
            </div>
          </div>

          {/* Purchase Links */}
          <div>
            <h4 className="text-sm font-bold mb-2" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>Where to Buy</h4>
            <div className="flex flex-wrap gap-2">
              {brand.links.map(l => (
                <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-lg border transition-colors hover:bg-[#F3ECE0]" style={{ borderColor: FOUNDATION.accent, color: FOUNDATION.accent }}>
                  {l.label} <ExternalLink size={11} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
