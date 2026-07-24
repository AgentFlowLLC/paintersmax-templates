'use client'

import { OWNER, SectionHeader, StatCard, formatCurrency } from './OwnerUI'
import { MARKETING_CAMPAIGNS } from '@/lib/owner-mock-data'

const PLATFORM_LABEL: Record<string, string> = {
  'google-ads': 'Google Ads',
  'facebook-ads': 'Facebook Ads',
  nextdoor: 'Nextdoor',
  organic: 'Organic',
  referral: 'Referral Program',
}

export default function Marketing() {
  const totalBudget = MARKETING_CAMPAIGNS.reduce((s, c) => s + c.monthly_budget, 0)
  const totalSpend = MARKETING_CAMPAIGNS.reduce((s, c) => s + c.spend_mtd, 0)
  const totalLeads = MARKETING_CAMPAIGNS.reduce((s, c) => s + c.leads_generated, 0)
  const blendedCPL = totalLeads > 0 ? totalSpend / totalLeads : 0

  return (
    <div>
      <SectionHeader eyebrow="Growth" title="Marketing" subtitle="What you're spending to find customers, and what it's returning." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Monthly Budget" value={formatCurrency(totalBudget)} />
        <StatCard label="Spent This Month" value={formatCurrency(totalSpend)} sub={`${Math.round((totalSpend / totalBudget) * 100)}% of budget`} />
        <StatCard label="Leads This Month" value={String(totalLeads)} tone="good" />
        <StatCard label="Blended Cost / Lead" value={formatCurrency(blendedCPL)} />
      </div>

      <div className="space-y-3">
        {MARKETING_CAMPAIGNS.map((camp) => {
          const pctSpent = camp.monthly_budget > 0 ? Math.min(100, Math.round((camp.spend_mtd / camp.monthly_budget) * 100)) : 0
          return (
            <div key={camp.id} className="rounded-xl border p-5" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
              <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                <div>
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{camp.name}</p>
                  <p className="text-xs mt-0.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>{PLATFORM_LABEL[camp.platform]}</p>
                </div>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    fontFamily: OWNER.body,
                    backgroundColor: camp.status === 'active' ? OWNER.goodSoft : OWNER.surface,
                    color: camp.status === 'active' ? OWNER.good : OWNER.inkSoft,
                  }}
                >
                  {camp.status === 'active' ? 'Active' : 'Paused'}
                </span>
              </div>

              {camp.monthly_budget > 0 && (
                <div className="mb-3">
                  <div className="h-1.5 rounded-full w-full" style={{ backgroundColor: OWNER.surface }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${pctSpent}%`, backgroundColor: OWNER.accent }} />
                  </div>
                  <p className="text-xs mt-1" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                    {formatCurrency(camp.spend_mtd)} of {formatCurrency(camp.monthly_budget)} spent ({pctSpent}%)
                  </p>
                </div>
              )}

              <div className="flex gap-6 text-xs" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                <span>Leads <strong style={{ color: OWNER.ink }}>{camp.leads_generated}</strong></span>
                <span>Cost / Lead <strong style={{ color: OWNER.ink }}>{camp.cost_per_lead > 0 ? formatCurrency(camp.cost_per_lead) : '—'}</strong></span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
