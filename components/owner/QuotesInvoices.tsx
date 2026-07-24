'use client'

import { useState } from 'react'
import { ChevronDown, FileText } from 'lucide-react'
import { OWNER, SectionHeader, StatusBadge, formatCurrency } from './OwnerUI'
import { QUOTES, INVOICES, CUSTOMERS } from '@/lib/owner-mock-data'

function customerName(id: string) {
  return CUSTOMERS.find((c) => c.id === id)?.name ?? 'Unknown Customer'
}

export default function QuotesInvoices() {
  const [tab, setTab] = useState<'quotes' | 'invoices'>('quotes')
  const [openQuote, setOpenQuote] = useState<string | null>(QUOTES[0]?.id ?? null)

  return (
    <div>
      <SectionHeader eyebrow="Money" title="Quotes & Invoices" subtitle="Everything sent to a customer, and everything still owed to you." />

      <div className="flex items-center gap-2 mb-5">
        {(['quotes', 'invoices'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-colors"
            style={{
              fontFamily: OWNER.body,
              backgroundColor: tab === t ? OWNER.ink : OWNER.card,
              color: tab === t ? '#ffffff' : OWNER.inkSoft,
              border: `1px solid ${tab === t ? OWNER.ink : OWNER.border}`,
            }}
          >
            {t === 'quotes' ? `Quotes (${QUOTES.length})` : `Invoices (${INVOICES.length})`}
          </button>
        ))}
      </div>

      {tab === 'quotes' && (
        <div className="space-y-3">
          {QUOTES.map((q) => {
            const open = openQuote === q.id
            return (
              <div key={q.id} className="rounded-xl border overflow-hidden" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
                <button
                  onClick={() => setOpenQuote(open ? null : q.id)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <FileText size={16} color={OWNER.accent} />
                    <div>
                      <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{customerName(q.customer_id)}</p>
                      <p className="text-xs mt-0.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Sent {q.created_at}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold" style={{ fontFamily: OWNER.mono, color: OWNER.ink }}>{formatCurrency(q.total)}</span>
                    <StatusBadge status={q.status} />
                    <ChevronDown size={16} color={OWNER.inkSoft} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </div>
                </button>
                {open && (
                  <div className="px-5 pb-5">
                    <div className="rounded-lg border overflow-hidden" style={{ borderColor: OWNER.border }}>
                      <table className="w-full text-sm">
                        <thead>
                          <tr style={{ backgroundColor: OWNER.surface }}>
                            <th className="text-left px-3 py-2 font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Item</th>
                            <th className="text-right px-3 py-2 font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Qty</th>
                            <th className="text-right px-3 py-2 font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {q.line_items.map((li, i) => (
                            <tr key={i} style={{ borderTop: `1px solid ${OWNER.border}` }}>
                              <td className="px-3 py-2" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{li.description}</td>
                              <td className="px-3 py-2 text-right" style={{ fontFamily: OWNER.mono, color: OWNER.ink }}>{li.quantity}</td>
                              <td className="px-3 py-2 text-right" style={{ fontFamily: OWNER.mono, color: OWNER.ink }}>{formatCurrency(li.total)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="flex justify-end gap-6 px-3 py-2.5 text-xs" style={{ backgroundColor: OWNER.surface, fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                        <span>Subtotal <strong style={{ color: OWNER.ink }}>{formatCurrency(q.subtotal)}</strong></span>
                        <span>Tax <strong style={{ color: OWNER.ink }}>{formatCurrency(q.tax)}</strong></span>
                        <span>Total <strong style={{ color: OWNER.ink }}>{formatCurrency(q.total)}</strong></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {tab === 'invoices' && (
        <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
          {INVOICES.map((inv, idx) => (
            <div key={inv.id} className="p-5 flex items-center justify-between gap-4 flex-wrap" style={{ borderTop: idx === 0 ? 'none' : `1px solid ${OWNER.border}` }}>
              <div>
                <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{customerName(inv.customer_id)}</p>
                <p className="text-xs mt-0.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Due {inv.due_date}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-bold" style={{ fontFamily: OWNER.mono, color: OWNER.ink }}>{formatCurrency(inv.amount_due - inv.amount_paid)}</p>
                  {inv.amount_paid > 0 && (
                    <p className="text-xs" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>{formatCurrency(inv.amount_paid)} paid of {formatCurrency(inv.amount_due)}</p>
                  )}
                </div>
                <StatusBadge status={inv.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
