'use client'

import { AlertTriangle, ArrowRight, Clock, MessageSquare } from 'lucide-react'
import { OWNER, SectionHeader, StatCard, StatusBadge, formatCurrency } from './OwnerUI'
import { JOBS, QUOTES, INVOICES, LEADS, OWNER_CALENDAR_EVENTS, CUSTOMERS, RECEPTIONIST_LOGS } from '@/lib/owner-mock-data'
import type { OwnerSection } from './OwnerSidebar'
import type { RecentFeedback } from '@/app/dashboard/page'

function customerName(id: string) {
  return CUSTOMERS.find((c) => c.id === id)?.name ?? 'Unknown Customer'
}

export default function Dashboard({
  navigate,
  businessName,
  recentFeedback,
}: {
  navigate: (s: OwnerSection) => void
  businessName?: string
  recentFeedback?: RecentFeedback[]
}) {
  const activeJobs = JOBS.filter((j) => j.status === 'active').length
  const pendingQuotesTotal = QUOTES.filter((q) => q.status === 'sent' || q.status === 'draft').reduce((sum, q) => sum + q.total, 0)
  const outstandingTotal = INVOICES.filter((i) => i.status !== 'paid').reduce((sum, i) => sum + (i.amount_due - i.amount_paid), 0)
  const newLeads = LEADS.filter((l) => l.status === 'new').length

  const today = OWNER_CALENDAR_EVENTS.filter((e) => e.date === '2025-06-23')
  const overdueInvoices = INVOICES.filter((i) => i.status === 'overdue')
  const followUpLeads = RECEPTIONIST_LOGS.filter((r) => r.outcome === 'needs-follow-up')

  return (
    <div>
      <SectionHeader eyebrow="Monday, June 23" title={`Good morning, ${businessName ?? 'Rose City'}`} subtitle="Here's what needs your attention today." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Active Jobs" value={String(activeJobs)} sub={`${JOBS.length} total on the books`} />
        <StatCard label="Quotes Outstanding" value={formatCurrency(pendingQuotesTotal)} sub="Awaiting customer response" />
        <StatCard label="Unpaid / Overdue" value={formatCurrency(outstandingTotal)} tone={overdueInvoices.length ? 'danger' : 'neutral'} sub={`${overdueInvoices.length} overdue invoice${overdueInvoices.length === 1 ? '' : 's'}`} />
        <StatCard label="New Leads" value={String(newLeads)} tone="good" sub="Not yet contacted" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's schedule */}
        <div className="rounded-xl border p-5" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold" style={{ fontFamily: OWNER.display, color: OWNER.ink }}>Today's Schedule</h2>
            <button onClick={() => navigate('calendar')} className="text-xs font-semibold flex items-center gap-1" style={{ fontFamily: OWNER.body, color: OWNER.accent }}>
              Full calendar <ArrowRight size={13} />
            </button>
          </div>
          {today.length === 0 && (
            <p className="text-sm" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Nothing scheduled today.</p>
          )}
          <div className="space-y-3">
            {today.map((ev) => (
              <div key={ev.id} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0" style={{ borderColor: OWNER.border }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: OWNER.accentSoft }}>
                  <Clock size={15} color={OWNER.accent} />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{ev.title}</p>
                  <p className="text-xs mt-0.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                    {ev.time_range}{ev.crew_names ? ` · ${ev.crew_names}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Needs attention */}
        <div className="rounded-xl border p-5" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
          <h2 className="text-sm font-bold mb-4" style={{ fontFamily: OWNER.display, color: OWNER.ink }}>Needs Your Attention</h2>
          <div className="space-y-3">
            {overdueInvoices.map((inv) => (
              <button key={inv.id} onClick={() => navigate('quotes-invoices')} className="w-full flex items-start gap-3 text-left pb-3 border-b last:border-0 last:pb-0" style={{ borderColor: OWNER.border }}>
                <AlertTriangle size={16} color={OWNER.danger} className="mt-0.5 shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>
                    {customerName(inv.customer_id)} — {formatCurrency(inv.amount_due - inv.amount_paid)} overdue
                  </p>
                  <p className="text-xs mt-0.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Due {inv.due_date}</p>
                </div>
                <StatusBadge status="overdue" />
              </button>
            ))}
            {followUpLeads.map((log) => (
              <button key={log.id} onClick={() => navigate('receptionist')} className="w-full flex items-start gap-3 text-left pb-3 border-b last:border-0 last:pb-0" style={{ borderColor: OWNER.border }}>
                <AlertTriangle size={16} color={OWNER.warn} className="mt-0.5 shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{log.caller_name} needs a follow-up</p>
                  <p className="text-xs mt-0.5 line-clamp-1" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>{log.summary}</p>
                </div>
                <StatusBadge status="needs-follow-up" />
              </button>
            ))}
            {overdueInvoices.length === 0 && followUpLeads.length === 0 && (
              <p className="text-sm" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>Nothing urgent — you're caught up.</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Feedback — real, from site_feedback (RLS-scoped to this client_id) */}
      <div className="mt-6 rounded-xl border p-5" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
        <h2 className="text-sm font-bold mb-4" style={{ fontFamily: OWNER.display, color: OWNER.ink }}>Recent Feedback</h2>
        {(!recentFeedback || recentFeedback.length === 0) && (
          <p className="text-sm" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>No feedback yet.</p>
        )}
        <div className="space-y-3">
          {recentFeedback?.map((fb) => (
            <div key={fb.id} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0" style={{ borderColor: OWNER.border }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: OWNER.accentSoft }}>
                <MessageSquare size={15} color={OWNER.accent} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{fb.message}</p>
                <p className="text-xs mt-0.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                  {fb.email ?? 'Anonymous'}{fb.page_url ? ` · ${fb.page_url}` : ''} · {new Date(fb.created_at).toLocaleString()}
                </p>
              </div>
              <StatusBadge status={fb.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
