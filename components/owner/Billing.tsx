'use client'

import { CheckCircle2, ExternalLink, RefreshCw, AlertTriangle } from 'lucide-react'
import { OWNER, SectionHeader, StatCard, formatCurrency } from './OwnerUI'
import { QUICKBOOKS_SUMMARY } from '@/lib/owner-mock-data'

export default function Billing() {
  const qb = QUICKBOOKS_SUMMARY

  return (
    <div>
      <SectionHeader
        eyebrow="Accounting"
        title="Billing"
        subtitle="A snapshot from QuickBooks — full bookkeeping stays in QuickBooks itself, this is just your at-a-glance view."
      />

      <div className="rounded-xl border p-5 mb-6 flex items-center justify-between gap-4 flex-wrap" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: qb.connected ? OWNER.goodSoft : OWNER.dangerSoft }}>
            {qb.connected ? <CheckCircle2 size={18} color={OWNER.good} /> : <AlertTriangle size={18} color={OWNER.danger} />}
          </div>
          <div>
            <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>
              {qb.connected ? `Connected to ${qb.company_name}` : 'Not connected'}
            </p>
            <p className="text-xs mt-0.5 flex items-center gap-1.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
              <RefreshCw size={11} /> Last synced {qb.last_synced}
            </p>
          </div>
        </div>
        <a
          href="#"
          className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg"
          style={{ fontFamily: OWNER.body, backgroundColor: OWNER.ink, color: '#fff' }}
        >
          Open in QuickBooks <ExternalLink size={14} />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Income (MTD)" value={formatCurrency(qb.income_mtd)} tone="good" />
        <StatCard label="Expenses (MTD)" value={formatCurrency(qb.expenses_mtd)} />
        <StatCard label="Net (MTD)" value={formatCurrency(qb.net_mtd)} tone="good" />
      </div>

      {qb.unsynced_invoices > 0 && (
        <div className="rounded-xl border p-4 flex items-start gap-3" style={{ backgroundColor: OWNER.warnSoft, borderColor: '#f3d9ad' }}>
          <AlertTriangle size={16} color={OWNER.warn} className="mt-0.5 shrink-0" />
          <p className="text-sm" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>
            {qb.unsynced_invoices} invoice{qb.unsynced_invoices === 1 ? '' : 's'} from PaintersMax {qb.unsynced_invoices === 1 ? "hasn't" : "haven't"} synced to QuickBooks yet. This usually clears on the next nightly sync.
          </p>
        </div>
      )}

      <p className="text-xs mt-6" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
        PaintersMax doesn't replace your accountant or QuickBooks — invoices and payments recorded here sync over automatically, and anything involving taxes or payroll stays in QuickBooks.
      </p>
    </div>
  )
}
