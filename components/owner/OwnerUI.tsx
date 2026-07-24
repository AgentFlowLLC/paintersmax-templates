// ─────────────────────────────────────────────────────────────────────────────
// Owner Portal — shared tokens & building blocks
// This is PaintersMax's own product UI (what every painter-client sees when
// they log in to run their business) — deliberately its own visual identity,
// separate from any individual painter's white-labeled storefront brand.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

export const OWNER = {
  ink: '#1c2128',
  inkSoft: '#5b6472',
  surface: '#f4f5f7',
  card: '#ffffff',
  border: '#e2e4e9',
  accent: '#d9720c',
  accentSoft: '#fdecdc',
  good: '#15803d',
  goodSoft: '#e8f5ec',
  warn: '#b45309',
  warnSoft: '#fdf1de',
  danger: '#b91c1c',
  dangerSoft: '#fbe9e9',
  display: 'var(--font-space-grotesk)',
  body: 'var(--font-inter)',
  mono: 'var(--font-geist-mono)',
}

export function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-1" style={{ fontFamily: OWNER.body, color: OWNER.accent }}>
        {eyebrow}
      </p>
      <h1 className="text-2xl font-bold" style={{ fontFamily: OWNER.display, color: OWNER.ink }}>
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm mt-1" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
          {subtitle}
        </p>
      )}
      <div
        className="mt-3 h-2 w-20"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, ${OWNER.accent} 0px, ${OWNER.accent} 1.5px, transparent 1.5px, transparent 6px)`,
        }}
        aria-hidden="true"
      />
    </div>
  )
}

export function StatCard({
  label,
  value,
  sub,
  tone = 'neutral',
}: {
  label: string
  value: string
  sub?: string
  tone?: 'neutral' | 'good' | 'warn' | 'danger'
}) {
  const toneColor = tone === 'good' ? OWNER.good : tone === 'warn' ? OWNER.warn : tone === 'danger' ? OWNER.danger : OWNER.ink
  return (
    <div className="rounded-xl p-5 border" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
      <p className="text-xs font-semibold uppercase tracking-wide" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
        {label}
      </p>
      <p className="text-2xl font-bold mt-1.5" style={{ fontFamily: OWNER.mono, color: toneColor }}>
        {value}
      </p>
      {sub && (
        <p className="text-xs mt-1" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
          {sub}
        </p>
      )}
    </div>
  )
}

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  // quotes
  draft: { bg: '#eceef1', text: '#5b6472', label: 'Draft' },
  sent: { bg: '#e4ecfb', text: '#2453a6', label: 'Sent' },
  accepted: { bg: '#e8f5ec', text: '#15803d', label: 'Accepted' },
  rejected: { bg: '#fbe9e9', text: '#b91c1c', label: 'Rejected' },
  // invoices
  unpaid: { bg: '#fdf1de', text: '#b45309', label: 'Unpaid' },
  partial: { bg: '#e4ecfb', text: '#2453a6', label: 'Partial' },
  paid: { bg: '#e8f5ec', text: '#15803d', label: 'Paid' },
  overdue: { bg: '#fbe9e9', text: '#b91c1c', label: 'Overdue' },
  // jobs
  pending: { bg: '#fdf1de', text: '#b45309', label: 'Pending' },
  active: { bg: '#e4ecfb', text: '#2453a6', label: 'Active' },
  completed: { bg: '#e8f5ec', text: '#15803d', label: 'Completed' },
  cancelled: { bg: '#eceef1', text: '#5b6472', label: 'Cancelled' },
  // leads
  new: { bg: '#fdecdc', text: '#b8560a', label: 'New' },
  contacted: { bg: '#e4ecfb', text: '#2453a6', label: 'Contacted' },
  converted: { bg: '#e8f5ec', text: '#15803d', label: 'Converted' },
  lost: { bg: '#eceef1', text: '#5b6472', label: 'Lost' },
  // crew
  'on-job': { bg: '#e4ecfb', text: '#2453a6', label: 'On Job' },
  available: { bg: '#e8f5ec', text: '#15803d', label: 'Available' },
  'off-today': { bg: '#eceef1', text: '#5b6472', label: 'Off Today' },
  // receptionist outcomes
  booked: { bg: '#e8f5ec', text: '#15803d', label: 'Booked' },
  'info-only': { bg: '#eceef1', text: '#5b6472', label: 'Info Only' },
  'needs-follow-up': { bg: '#fdf1de', text: '#b45309', label: 'Needs Follow-Up' },
  spam: { bg: '#fbe9e9', text: '#b91c1c', label: 'Likely Spam' },
}

export function StatusBadge({ status }: { status: string }) {
  const s = STATUS_STYLES[status] ?? { bg: '#eceef1', text: '#5b6472', label: status }
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ backgroundColor: s.bg, color: s.text, fontFamily: OWNER.body }}
    >
      {s.label}
    </span>
  )
}

export function formatCurrency(n: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}
