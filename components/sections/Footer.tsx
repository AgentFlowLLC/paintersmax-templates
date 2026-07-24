'use client'

import Link from 'next/link'
import { Phone, Mail, Star, Globe, Share2 } from 'lucide-react'
import { FOUNDATION, Container } from './FoundationUI'
import { siteConfig } from '@/lib/site.config'

export default function Footer() {
  const { company, services, cities } = siteConfig

  return (
    <footer style={{ backgroundColor: FOUNDATION.ink }}>
      <Container className="py-14">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-8">
          <div className="col-span-2">
            <p className="text-lg font-bold mb-2" style={{ fontFamily: FOUNDATION.display, color: '#fff' }}>{company.name}</p>
            <p className="text-sm mb-4 max-w-xs" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.65)' }}>
              {company.tagline}, serving East Texas since {company.foundedYear}.
            </p>
            <a href={`tel:${company.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 text-sm mb-1.5" style={{ fontFamily: FOUNDATION.body, color: '#fff' }}>
              <Phone size={13} /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-sm mb-4" style={{ fontFamily: FOUNDATION.body, color: '#fff' }}>
              <Mail size={13} /> {company.email}
            </a>
            <div className="flex gap-3">
              <Globe size={17} color="#fff" style={{ opacity: 0.65 }} />
              <Share2 size={17} color="#fff" style={{ opacity: 0.65 }} />
              <Star size={17} color="#fff" style={{ opacity: 0.65 }} />
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>Services</p>
            {services.slice(0, 5).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="block text-sm mb-2" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.65)' }}>
                {s.title}
              </Link>
            ))}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>Service Areas</p>
            {cities.map((c) => (
              <Link key={c.slug} href={`/service-areas/${c.slug}`} className="block text-sm mb-2" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.65)' }}>
                {c.name}
              </Link>
            ))}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>Company</p>
            {[['About', '/about'], ['Financing', '/financing'], ['Contact', '/contact'], ['Privacy Policy', '/privacy'], ['Terms', '/terms']].map(([label, href]) => (
              <Link key={href} href={href} className="block text-sm mb-2" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.65)' }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-10 pt-6 border-t flex flex-wrap justify-between gap-2" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
          <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.45)' }}>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: 'rgba(255,255,255,0.35)' }}>
            Powered by PaintersMax
          </p>
        </div>
      </Container>
    </footer>
  )
}
