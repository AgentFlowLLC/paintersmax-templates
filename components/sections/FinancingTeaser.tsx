'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Wallet, ArrowRight } from 'lucide-react'
import { FOUNDATION, Container, SectionHeading, PrimaryButton } from './FoundationUI'

export default function FinancingTeaser() {
  const [amount, setAmount] = useState(6000)
  const monthly = Math.round((amount / 24) * 1.06) // rough illustrative APR, real number comes from Wisetack

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center" style={{ backgroundColor: FOUNDATION.primary }}>
          <div>
            <Wallet size={26} color={FOUNDATION.accent} className="mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
              Pay Over Time, Not All at Once
            </h2>
            <p className="text-sm sm:text-base mb-6" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.8)' }}>
              Financing through Wisetack lets you spread the cost of your project across simple monthly payments — no impact to your credit to check your rate.
            </p>
            <Link href="/financing">
              <PrimaryButton className="!bg-white">
                <span style={{ color: FOUNDATION.primary }}>See Financing Options</span>
                <ArrowRight size={15} color={FOUNDATION.primary} />
              </PrimaryButton>
            </Link>
          </div>
          <div className="rounded-xl p-6" style={{ backgroundColor: '#fff' }}>
            <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>Quick Estimate</p>
            <label className="text-sm font-semibold flex justify-between mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
              Project Cost <span>${amount.toLocaleString()}</span>
            </label>
            <input type="range" min={1000} max={20000} step={500} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full mb-5" style={{ accentColor: FOUNDATION.primary }} />
            <div className="rounded-lg p-4 text-center" style={{ backgroundColor: FOUNDATION.primarySoft }}>
              <p className="text-2xl font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>${monthly}/mo</p>
              <p className="text-xs mt-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>estimated over 24 months</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
