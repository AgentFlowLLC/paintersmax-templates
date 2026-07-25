'use client'

import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FOUNDATION, PrimaryButton } from '@/components/sections/FoundationUI'

const ILLUSTRATIVE_APR = 8.9 // real number comes from Wisetack prequalification

function computeSchedule(principal: number, aprPercent: number, termMonths: number) {
  const monthlyRate = aprPercent / 100 / 12
  const payment =
    monthlyRate === 0
      ? principal / termMonths
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) / (Math.pow(1 + monthlyRate, termMonths) - 1)

  let balance = principal
  const rows: { month: number; payment: number; principal: number; interest: number; balance: number }[] = []
  for (let month = 1; month <= termMonths; month++) {
    const interest = balance * monthlyRate
    let principalPaid = payment - interest
    if (month === termMonths) principalPaid = balance // absorb rounding on the last payment
    balance = Math.max(0, balance - principalPaid)
    rows.push({ month, payment, principal: principalPaid, interest, balance })
  }

  const totalPaid = rows.reduce((sum, r) => sum + r.payment, 0)
  const totalInterest = totalPaid - principal

  return { payment, rows, totalPaid, totalInterest }
}

export default function AmortizationCalculator() {
  const [amount, setAmount] = useState(8000)
  const [apr, setApr] = useState(ILLUSTRATIVE_APR)
  const [term, setTerm] = useState(24)
  const [showSchedule, setShowSchedule] = useState(false)

  const { payment, rows, totalPaid, totalInterest } = useMemo(
    () => computeSchedule(amount, apr, term),
    [amount, apr, term],
  )

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="rounded-xl border p-6" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
          <div className="mb-6">
            <label className="text-sm font-semibold flex justify-between mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
              Loan Amount <span style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>${amount.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min={500}
              max={25000}
              step={250}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-[#1C3D5A]"
            />
            <div className="flex justify-between text-[10px] mt-1" style={{ color: FOUNDATION.inkSoft }}>
              <span>$500</span><span>$25,000</span>
            </div>
          </div>

          <div className="mb-6">
            <label className="text-sm font-semibold flex justify-between mb-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
              APR <span style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.primary }}>{apr.toFixed(1)}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={25}
              step={0.1}
              value={apr}
              onChange={(e) => setApr(Number(e.target.value))}
              className="w-full accent-[#1C3D5A]"
            />
            <div className="flex justify-between text-[10px] mt-1" style={{ color: FOUNDATION.inkSoft }}>
              <span>0%</span><span>25%</span>
            </div>
            <p className="text-[10px] mt-1" style={{ color: FOUNDATION.inkSoft }}>Illustrative — your real rate comes from prequalification, no credit impact.</p>
          </div>

          <div>
            <label className="text-sm font-semibold block mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Term (months)</label>
            <div className="grid grid-cols-4 gap-2">
              {[12, 18, 24, 36].map((t) => (
                <button
                  key={t}
                  onClick={() => setTerm(t)}
                  className="py-2.5 rounded-lg text-sm font-semibold border-2 transition-all"
                  style={{
                    borderColor: term === t ? FOUNDATION.primary : FOUNDATION.border,
                    backgroundColor: term === t ? FOUNDATION.primarySoft : 'transparent',
                    color: FOUNDATION.ink,
                    fontFamily: FOUNDATION.body,
                  }}
                >
                  {t} mo
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="rounded-xl p-6" style={{ backgroundColor: FOUNDATION.primary }}>
          <p className="text-xs uppercase tracking-wide font-semibold mb-4" style={{ color: '#E8D9BC' }}>Your Estimated Payment</p>
          <p className="text-4xl font-bold mb-1" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>
            ${payment.toLocaleString(undefined, { maximumFractionDigits: 0 })}<span className="text-lg opacity-70">/mo</span>
          </p>
          <p className="text-xs mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>over {term} months at {apr.toFixed(1)}% APR (illustrative)</p>

          <div className="space-y-2 mb-5">
            <div className="flex justify-between text-xs" style={{ color: 'rgba(255,255,255,0.75)' }}>
              <span>Loan amount</span><span className="font-bold text-white">${amount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs" style={{ color: 'rgba(255,255,255,0.75)' }}>
              <span>Total interest</span><span className="font-bold text-white">${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div className="flex justify-between text-xs pt-2 border-t" style={{ color: 'rgba(255,255,255,0.75)', borderColor: 'rgba(255,255,255,0.15)' }}>
              <span>Total paid</span><span className="font-bold text-white">${totalPaid.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
          </div>

          <PrimaryButton className="!bg-white w-full justify-center">
            <span style={{ color: FOUNDATION.primary }}>Check My Rate (no credit impact)</span>
          </PrimaryButton>
        </div>
      </div>

      {/* Expandable amortization schedule */}
      <div className="mt-6">
        <button
          onClick={() => setShowSchedule((v) => !v)}
          className="flex items-center gap-2 text-sm font-semibold mx-auto"
          style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}
        >
          {showSchedule ? 'Hide' : 'View'} full amortization schedule
          <ChevronDown size={16} style={{ transform: showSchedule ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
        </button>

        {showSchedule && (
          <div className="mt-4 rounded-xl border overflow-hidden" style={{ borderColor: FOUNDATION.border }}>
            <div className="max-h-96 overflow-y-auto">
              <table className="w-full text-xs" style={{ fontFamily: FOUNDATION.body }}>
                <thead className="sticky top-0" style={{ backgroundColor: FOUNDATION.card }}>
                  <tr>
                    {['Month', 'Payment', 'Principal', 'Interest', 'Balance'].map((h) => (
                      <th key={h} className="text-right px-3 py-2 font-semibold" style={{ color: FOUNDATION.inkSoft, borderBottom: `1px solid ${FOUNDATION.border}` }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.month}>
                      <td className="text-right px-3 py-1.5" style={{ color: FOUNDATION.ink }}>{row.month}</td>
                      <td className="text-right px-3 py-1.5" style={{ color: FOUNDATION.ink }}>${row.payment.toFixed(2)}</td>
                      <td className="text-right px-3 py-1.5" style={{ color: FOUNDATION.ink }}>${row.principal.toFixed(2)}</td>
                      <td className="text-right px-3 py-1.5" style={{ color: FOUNDATION.ink }}>${row.interest.toFixed(2)}</td>
                      <td className="text-right px-3 py-1.5" style={{ color: FOUNDATION.ink }}>${row.balance.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
