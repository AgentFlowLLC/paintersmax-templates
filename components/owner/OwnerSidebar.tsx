'use client'

import {
  LayoutDashboard,
  PhoneCall,
  Users,
  FileText,
  CalendarDays,
  HardHat,
  Megaphone,
  Wallet,
  ArrowLeft,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'

export type OwnerSection =
  | 'dashboard'
  | 'receptionist'
  | 'crm'
  | 'quotes-invoices'
  | 'calendar'
  | 'crew'
  | 'marketing'
  | 'billing'

type Props = {
  active: OwnerSection
  setActive: (s: OwnerSection) => void
  onExit: () => void
  businessName?: string
}

const NAV_ITEMS: { id: OwnerSection; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'receptionist', label: 'Receptionist', icon: PhoneCall },
  { id: 'crm', label: 'CRM', icon: Users },
  { id: 'quotes-invoices', label: 'Quotes & Invoices', icon: FileText },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'crew', label: 'Crew', icon: HardHat },
  { id: 'marketing', label: 'Marketing', icon: Megaphone },
  { id: 'billing', label: 'Billing', icon: Wallet },
]

const DISPLAY = 'var(--font-space-grotesk)'
const BODY = 'var(--font-inter)'

export default function OwnerSidebar({ active, setActive, onExit, businessName }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const NavList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            onClick={() => { setActive(id); onNavigate?.() }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200"
            style={{
              fontFamily: BODY,
              backgroundColor: isActive ? '#d9720c' : 'transparent',
              color: isActive ? '#ffffff' : '#c7cbd3',
            }}
            onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = '#2a2f38' }}
            onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent' }}
          >
            <Icon size={17} strokeWidth={2} />
            {label}
          </button>
        )
      })}
    </nav>
  )

  return (
    <>
      {/* Mobile top bar */}
      <div
        className="lg:hidden flex items-center justify-between px-4 h-14 border-b sticky top-0 z-40"
        style={{ backgroundColor: '#1c2128', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <span className="text-sm font-bold tracking-tight" style={{ fontFamily: DISPLAY, color: '#ffffff' }}>
          PaintersMax <span style={{ color: '#d9720c' }}>Owner</span>
        </span>
        <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="p-2 text-white">
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-72 flex flex-col" style={{ backgroundColor: '#1c2128' }}>
            <div className="flex items-center justify-between px-4 h-14 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <span className="text-sm font-bold" style={{ fontFamily: DISPLAY, color: '#ffffff' }}>
                PaintersMax <span style={{ color: '#d9720c' }}>Owner</span>
              </span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-1 text-white">
                <X size={20} />
              </button>
            </div>
            <NavList onNavigate={() => setMobileOpen(false)} />
            <div className="p-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <button
                onClick={onExit}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium text-[#c7cbd3] hover:bg-[#2a2f38] transition-colors"
                style={{ fontFamily: BODY }}
              >
                <ArrowLeft size={15} /> Back to storefront view
              </button>
            </div>
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0"
        style={{ backgroundColor: '#1c2128' }}
      >
        <div className="px-5 pt-6 pb-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1" style={{ fontFamily: BODY, color: '#7d8794' }}>
            PaintersMax
          </p>
          <h1 className="text-lg font-bold leading-tight" style={{ fontFamily: DISPLAY, color: '#ffffff' }}>
            {businessName ?? 'Rose City Painters'}
          </h1>
          {/* Tick-mark rule — measuring-tape motif, the Owner Portal's signature detail */}
          <div
            className="mt-3 h-2 w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #d9720c 0px, #d9720c 1.5px, transparent 1.5px, transparent 8px)',
              opacity: 0.9,
            }}
            aria-hidden="true"
          />
        </div>

        <NavList />

        <div className="p-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <button
            onClick={onExit}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors"
            style={{ fontFamily: BODY, color: '#c7cbd3' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2a2f38')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            <ArrowLeft size={15} /> Back to storefront view
          </button>
        </div>
      </aside>
    </>
  )
}
