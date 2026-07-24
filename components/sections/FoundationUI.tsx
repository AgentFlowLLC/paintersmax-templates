// ─────────────────────────────────────────────────────────────────────────────
// FOUNDATION — Theme Pack #2 (Blueprint Section 8)
// This is the live default public-site theme for every painter-client's
// storefront, service pages, and city pages. Construction Black (Pack #1)
// stays available in the system per Section 9B, but is not applied here.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

export const FOUNDATION = {
  bg: '#FAFAF7',
  card: '#FFFFFF',
  ink: '#1B2B3A',
  inkSoft: '#64707C',
  primary: '#1C3D5A',
  primarySoft: '#E6ECF1',
  accent: '#9C7A3C',
  accentSoft: '#F3ECE0',
  good: '#1F7A4D',
  goodSoft: '#E7F3EC',
  warn: '#B5811A',
  danger: '#B23B3B',
  border: '#E3E0D8',
  display: 'var(--font-fraunces)',
  body: 'var(--font-inter)',
}

export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`max-w-6xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>
}

// The "Two-Coat Rule" — Foundation's signature element. A thin double
// hairline (navy + brass) under section headers and between major sections.
// A quiet nod to a real claim in the content (two coats minimum), not
// decoration for its own sake.
export function TwoCoatRule({ align = 'left', width = 96 }: { align?: 'left' | 'center'; width?: number }) {
  return (
    <div className={`flex flex-col gap-[3px] ${align === 'center' ? 'items-center' : 'items-start'}`} style={{ width }} aria-hidden="true">
      <div className="h-[2px] w-full" style={{ backgroundColor: FOUNDATION.primary }} />
      <div className="h-[2px] w-full" style={{ backgroundColor: FOUNDATION.accent }} />
    </div>
  )
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-3"
      style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}
    >
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col mb-10 ${alignClass}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl sm:text-4xl font-bold leading-tight" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-base ${align === 'center' ? 'mx-auto' : ''}`} style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
          {subtitle}
        </p>
      )}
      <div className="mt-4">
        <TwoCoatRule align={align} />
      </div>
    </div>
  )
}

export function PrimaryButton({
  children,
  onClick,
  className = '',
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm transition-transform duration-200 hover:-translate-y-0.5 ${className}`}
      style={{ fontFamily: FOUNDATION.body, backgroundColor: FOUNDATION.primary, color: '#fff' }}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({
  children,
  onClick,
  className = '',
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm border-2 transition-colors duration-200 ${className}`}
      style={{ fontFamily: FOUNDATION.body, borderColor: FOUNDATION.primary, color: FOUNDATION.primary, backgroundColor: 'transparent' }}
    >
      {children}
    </button>
  )
}
