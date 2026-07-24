'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Brush, Phone, ChevronDown, Lock, Building2 } from 'lucide-react'

type View = 'storefront' | 'wizard' | 'portal' | 'owner'

type Props = {
  activeView: View
  setView: (v: View) => void
}

export default function SiteHeader({ activeView, setView }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navItems: { id: View; label: string; icon?: React.ElementType }[] = [
    { id: 'storefront', label: 'Storefront' },
    { id: 'wizard', label: 'Get a Quote' },
    { id: 'portal', label: 'Client Portal', icon: Lock },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out"
      style={{
        backgroundColor: scrolled || mobileOpen ? 'rgba(20, 45, 22, 0.98)' : 'rgba(20, 45, 22, 0.75)',
        backdropFilter: 'blur(12px)',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.25)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => { setView('storefront'); setMobileOpen(false) }}
          className="flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-80"
          aria-label="Rose City Painters — Home"
        >
          <div className="w-8 h-8 rounded-full bg-[#9C7A3C] flex items-center justify-center flex-shrink-0">
            <Brush size={16} color="#14293E" />
          </div>
          <div>
            <div className="text-[#FAFAF7] font-bold text-sm leading-none" style={{ fontFamily: 'var(--font-fraunces)' }}>
              Rose City Painters
            </div>
            <div className="text-[#9C7A3C] text-xs leading-none mt-0.5" style={{ fontFamily: 'var(--font-inter)' }}>
              Tyler, Texas
            </div>
          </div>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-in-out"
              style={{
                backgroundColor: activeView === id ? '#FAFAF7' : 'transparent',
                color: activeView === id ? '#14293E' : '#FAFAF7',
                fontFamily: 'var(--font-inter)',
              }}
            >
              {Icon && <Icon size={13} />}
              {label}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setView('owner')}
            className="flex items-center gap-1.5 text-[#FAFAF7]/50 hover:text-[#FAFAF7]/90 text-xs font-medium transition-colors duration-300"
            style={{ fontFamily: 'var(--font-inter)' }}
            title="Business owner login — not for customers"
          >
            <Building2 size={12} />
            Business Login
          </button>
          <div className="w-px h-4 bg-[#FAFAF7]/20" />
          <a
            href="tel:9032349876"
            className="flex items-center gap-2 text-[#FAFAF7]/70 hover:text-[#9C7A3C] text-sm font-medium transition-colors duration-300"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            <Phone size={14} />
            (903) 234-9876
          </a>
          <button
            onClick={() => setView('wizard')}
            className="bg-[#9C7A3C] hover:bg-[#7a5f2e] text-[#FAFAF7] px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#9C7A3C]/40"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Free Estimate
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-[#FAFAF7]/10 text-[#FAFAF7] transition-all duration-300 hover:bg-[#FAFAF7]/20"
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#14293E] border-t border-[#FAFAF7]/10 px-6 py-4 space-y-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setView(id); setMobileOpen(false) }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300"
              style={{
                backgroundColor: activeView === id ? '#1C3D5A' : 'transparent',
                color: activeView === id ? '#FAFAF7' : '#FAFAF7',
                borderLeft: activeView === id ? '3px solid #9C7A3C' : '3px solid transparent',
                fontFamily: 'var(--font-inter)',
              }}
            >
              {Icon && <Icon size={14} />}
              {label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#FAFAF7]/10">
            <a
              href="tel:9032349876"
              className="flex items-center gap-2 px-4 py-3 text-[#9C7A3C] text-sm font-medium"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              <Phone size={14} />
              (903) 234-9876
            </a>
            <button
              onClick={() => { setView('owner'); setMobileOpen(false) }}
              className="w-full flex items-center gap-2 px-4 py-3 text-[#FAFAF7]/50 text-xs font-medium"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              <Building2 size={12} />
              Business Login (owners only)
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
