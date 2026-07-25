'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FOUNDATION } from '@/components/sections/FoundationUI'

const FAQS = [
  { q: 'Does checking my rate affect my credit score?', a: "No — prequalification uses a soft credit check that doesn't impact your score. A hard inquiry only happens if you formally accept an offer." },
  { q: 'How long does approval take?', a: 'Most prequalification decisions come back in under a minute. Full approval typically takes same-day.' },
  { q: 'Can I pay off my loan early?', a: 'Yes — there are no prepayment penalties. Paying early reduces your total interest.' },
  { q: 'What credit score do I need?', a: "There's no strict minimum — approval considers your full financial picture, not just a single credit score number." },
  { q: 'Is my down payment required?', a: 'No down payment is required to finance a project, though a deposit is still collected to schedule your crew, same as any project.' },
]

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

export default function FinancingFAQAccordion() {
  return (
    <div className="max-w-3xl mx-auto">
      {FAQS.map((item, i) => (
        <FAQItem key={item.q} q={item.q} a={item.a} defaultOpen={i === 0} />
      ))}
    </div>
  )
}
