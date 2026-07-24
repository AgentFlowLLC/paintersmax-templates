'use client'

import { useState, useMemo } from 'react'
import { Calculator, Mail } from 'lucide-react'
import { FOUNDATION, Container, SectionHeading, PrimaryButton } from './FoundationUI'

const BRAND_MULTIPLIER: Record<string, number> = {
  'Behr / Valspar (Value)': 1.0,
  'Sherwin-Williams (Standard)': 1.2,
  'Benjamin Moore (Premium)': 1.4,
}
const BASE_PER_ROOM = 650

export default function CostCalculator() {
  const [rooms, setRooms] = useState(4)
  const [roomSize, setRoomSize] = useState<'average' | 'large'>('average')
  const [brand, setBrand] = useState('Sherwin-Williams (Standard)')

  const estimate = useMemo(() => {
    const sizeMultiplier = roomSize === 'large' ? 1.35 : 1
    const low = rooms * BASE_PER_ROOM * BRAND_MULTIPLIER[brand] * sizeMultiplier * 0.85
    const high = rooms * BASE_PER_ROOM * BRAND_MULTIPLIER[brand] * sizeMultiplier * 1.2
    return { low: Math.round(low / 50) * 50, high: Math.round(high / 50) * 50 }
  }, [rooms, roomSize, brand])

  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: FOUNDATION.card }}>
      <Container>
        <SectionHeading eyebrow="Instant Ballpark" title="What Might This Cost?" subtitle="A rough range in seconds — your actual quote comes from a free in-person walkthrough." />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 space-y-6">
            <div>
              <label className="text-sm font-semibold flex items-center justify-between mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
                Number of Rooms <span style={{ color: FOUNDATION.primary }}>{rooms}</span>
              </label>
              <input
                type="range" min={1} max={12} value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
                className="w-full accent-current"
                style={{ accentColor: FOUNDATION.primary }}
              />
            </div>
            <div>
              <label className="text-sm font-semibold block mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Average Room Size</label>
              <div className="flex gap-2">
                {(['average', 'large'] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setRoomSize(size)}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize border-2 transition-colors"
                    style={{
                      fontFamily: FOUNDATION.body,
                      borderColor: roomSize === size ? FOUNDATION.primary : FOUNDATION.border,
                      backgroundColor: roomSize === size ? FOUNDATION.primarySoft : 'transparent',
                      color: FOUNDATION.ink,
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold block mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Paint Brand</label>
              <div className="space-y-2">
                {Object.keys(BRAND_MULTIPLIER).map((b) => (
                  <button
                    key={b}
                    onClick={() => setBrand(b)}
                    className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium border-2 transition-colors"
                    style={{
                      fontFamily: FOUNDATION.body,
                      borderColor: brand === b ? FOUNDATION.primary : FOUNDATION.border,
                      backgroundColor: brand === b ? FOUNDATION.primarySoft : 'transparent',
                      color: FOUNDATION.ink,
                    }}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-xl p-7 text-center" style={{ backgroundColor: FOUNDATION.primary }}>
            <Calculator size={22} color={FOUNDATION.accent} className="mx-auto mb-3" />
            <p className="text-xs uppercase tracking-wide font-semibold mb-2" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.7)' }}>
              Estimated Range
            </p>
            <p className="text-3xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
              ${estimate.low.toLocaleString()}–${estimate.high.toLocaleString()}
            </p>
            <PrimaryButton className="!bg-white w-full">
              <Mail size={15} color={FOUNDATION.primary} />
              <span style={{ color: FOUNDATION.primary }}>Email Me This Estimate</span>
            </PrimaryButton>
          </div>
        </div>
      </Container>
    </section>
  )
}
