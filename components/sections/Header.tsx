'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, ChevronDown, LogIn, Building2 } from 'lucide-react'
import { FOUNDATION } from './FoundationUI'
import { siteConfig } from '@/lib/site.config'

export default function Header({ onOwnerLogin, onSignIn }: { onOwnerLogin?: () => void; onSignIn?: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const { company, services, cities } = siteConfig

  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm border-b" style={{ backgroundColor: 'rgba(250,250,247,0.92)', borderColor: FOUNDATION.border }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-xl font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            {company.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button className="flex items-center gap-1 text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
              Services <ChevronDown size={14} />
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[560px]">
                <div className="rounded-xl border shadow-lg grid grid-cols-2 gap-1 p-3" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="px-3 py-2.5 rounded-lg text-sm hover:bg-[#F3ECE0] transition-colors"
                      style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}
                    >
                      <span className="font-semibold">{s.title}</span>
                      <span className="block text-xs mt-0.5" style={{ color: FOUNDATION.inkSoft }}>{s.priceRange}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/service-areas" className="text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
            Service Areas
          </Link>
          <Link href="/gallery" className="text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
            Project Showcase
          </Link>
          <Link href="/financing" className="text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
            Financing
          </Link>
          <Link href="/about" className="text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
            About
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <button
            onClick={onSignIn}
            className="flex items-center gap-1.5 text-xs font-medium hover:opacity-70 transition-opacity"
            style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}
          >
            <LogIn size={14} /> Sign in with Google
          </button>
          <div className="w-px h-4" style={{ backgroundColor: FOUNDATION.border }} />
          <a
            href={`tel:${company.phone.replace(/[^0-9]/g, '')}`}
            className="flex items-center gap-2 text-sm font-bold"
            style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}
          >
            <Phone size={15} /> {company.phone}
          </a>
          <button
            onClick={onOwnerLogin}
            className="flex items-center gap-1.5 text-[11px] font-medium opacity-50 hover:opacity-90 transition-opacity"
            style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}
            title="Business owner login — not for customers"
          >
            <Building2 size={11} /> Business Login
          </button>
        </div>

        <button className="lg:hidden p-2" onClick={() => setMobileOpen(true)} aria-label="Open menu">
          <Menu size={22} color={FOUNDATION.ink} />
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50" style={{ backgroundColor: FOUNDATION.bg }}>
          <div className="flex items-center justify-between px-5 h-20 border-b" style={{ borderColor: FOUNDATION.border }}>
            <span className="text-lg font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>{company.name}</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={22} color={FOUNDATION.ink} /></button>
          </div>
          <div className="p-5 space-y-1 overflow-y-auto">
            <p className="text-xs font-bold uppercase tracking-wide mb-2 mt-2" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>Services</p>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-medium" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
                {s.title}
              </Link>
            ))}
            <div className="h-px my-3" style={{ backgroundColor: FOUNDATION.border }} />
            {[
              ['Service Areas', '/service-areas'],
              ['Project Showcase', '/gallery'],
              ['Financing', '/financing'],
              ['About', '/about'],
              ['Contact', '/contact'],
              ['Terms', '/terms'],
            ].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="block py-2.5 text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>
                {label}
              </Link>
            ))}
            <div className="h-px my-3" style={{ backgroundColor: FOUNDATION.border }} />
            <button onClick={() => { onSignIn?.(); setMobileOpen(false) }} className="flex items-center gap-2 py-2.5 text-sm font-medium" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
              <LogIn size={14} /> Sign in with Google
            </button>
            <a href={`tel:${company.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 py-2.5 text-sm font-bold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}>
              <Phone size={15} /> {company.phone}
            </a>
            <button onClick={() => { onOwnerLogin?.(); setMobileOpen(false) }} className="flex items-center gap-1.5 py-2.5 text-xs" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
              <Building2 size={12} /> Business Login (owners only)
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
