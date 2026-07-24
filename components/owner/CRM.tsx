'use client'

import { useState } from 'react'
import { Search, Mail, Phone, MapPin, Building2, Home } from 'lucide-react'
import { OWNER, SectionHeader, StatusBadge } from './OwnerUI'
import { CUSTOMERS, LEADS, JOBS } from '@/lib/owner-mock-data'

export default function CRM() {
  const [tab, setTab] = useState<'customers' | 'leads'>('leads')
  const [query, setQuery] = useState('')

  const filteredCustomers = CUSTOMERS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
  const filteredLeads = LEADS.filter((l) => l.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div>
      <SectionHeader eyebrow="CRM" title="Customers & Leads" subtitle="Every relationship, from first inquiry to finished job." />

      <div className="flex items-center gap-2 mb-5">
        {(['leads', 'customers'] as const).map((t) => (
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
            {t === 'leads' ? `Leads (${LEADS.length})` : `Customers (${CUSTOMERS.length})`}
          </button>
        ))}
        <div className="flex-1" />
        <div className="relative w-full max-w-[220px]">
          <Search size={15} color={OWNER.inkSoft} className="absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-sm border focus:outline-none"
            style={{ fontFamily: OWNER.body, borderColor: OWNER.border, color: OWNER.ink }}
          />
        </div>
      </div>

      {tab === 'leads' && (
        <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
          {filteredLeads.map((lead, idx) => (
            <div key={lead.id} className="p-5 flex items-start gap-4 flex-wrap" style={{ borderTop: idx === 0 ? 'none' : `1px solid ${OWNER.border}` }}>
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{lead.name}</p>
                  <StatusBadge status={lead.status} />
                </div>
                <p className="text-xs mt-1" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                  {lead.job_type} · via {lead.source}
                </p>
                {lead.message && (
                  <p className="text-sm mt-2" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{lead.message}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5 text-xs shrink-0" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                {lead.phone && <span className="flex items-center gap-1.5"><Phone size={12} /> {lead.phone}</span>}
                {lead.email && <span className="flex items-center gap-1.5"><Mail size={12} /> {lead.email}</span>}
              </div>
            </div>
          ))}
          {filteredLeads.length === 0 && (
            <p className="p-5 text-sm" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>No leads match "{query}".</p>
          )}
        </div>
      )}

      {tab === 'customers' && (
        <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
          {filteredCustomers.map((c, idx) => {
            const jobCount = JOBS.filter((j) => j.customer_id === c.id).length
            return (
              <div key={c.id} className="p-5 flex items-start gap-4 flex-wrap" style={{ borderTop: idx === 0 ? 'none' : `1px solid ${OWNER.border}` }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: OWNER.accentSoft }}>
                  {c.type === 'commercial' ? <Building2 size={16} color={OWNER.accent} /> : <Home size={16} color={OWNER.accent} />}
                </div>
                <div className="flex-1 min-w-[200px]">
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{c.name}</p>
                  <p className="text-xs mt-1 flex items-center gap-1.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                    <MapPin size={12} /> {c.address}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 text-xs shrink-0" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                  <span className="flex items-center gap-1.5"><Phone size={12} /> {c.phone}</span>
                  <span className="flex items-center gap-1.5"><Mail size={12} /> {c.email}</span>
                </div>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
                  style={{ fontFamily: OWNER.body, backgroundColor: OWNER.surface, color: OWNER.inkSoft }}
                >
                  {jobCount} job{jobCount === 1 ? '' : 's'}
                </span>
              </div>
            )
          })}
          {filteredCustomers.length === 0 && (
            <p className="p-5 text-sm" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>No customers match "{query}".</p>
          )}
        </div>
      )}
    </div>
  )
}
