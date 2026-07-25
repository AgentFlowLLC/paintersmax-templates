import type { Metadata } from 'next'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { Container, FOUNDATION } from '@/components/sections/FoundationUI'
import ContactForm from '@/components/contact/ContactForm'
import { siteConfig } from '@/lib/site.config'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.company.name}`,
  description: `Get in touch with ${siteConfig.company.name} — call, email, or send a message and we'll get back to you.`,
}

export default function ContactPage() {
  const { company, hours } = siteConfig

  return (
    <div style={{ backgroundColor: FOUNDATION.bg }}>
      <Header />

      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl text-center mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.accent }}>
            Contact
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
            Get In Touch
          </h1>
          <p className="text-base" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            Questions about a project, scheduling, or anything else — reach out and we'll get back to you.
          </p>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <ContactForm />

            <div className="space-y-6">
              <div className="rounded-xl border p-6" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
                <h3 className="text-sm font-bold mb-4" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>Contact Info</h3>
                <div className="space-y-3">
                  <a href={`tel:${company.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-3 text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}>
                    <Phone size={16} /> {company.phone}
                  </a>
                  <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-sm font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}>
                    <Mail size={16} /> {company.email}
                  </a>
                </div>
              </div>

              <div className="rounded-xl border p-6" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={16} color={FOUNDATION.accent} />
                  <h3 className="text-sm font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>Business Hours</h3>
                </div>
                <div className="space-y-2">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
                      <span>{h.day}</span>
                      <span className="font-semibold" style={{ color: FOUNDATION.ink }}>{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder — no Google Maps key wired yet */}
              <div className="rounded-xl border overflow-hidden aspect-[4/3] flex items-center justify-center" style={{ backgroundColor: FOUNDATION.primarySoft, borderColor: FOUNDATION.border }}>
                <div className="text-center">
                  <MapPin size={28} color={FOUNDATION.primary} className="mx-auto mb-2" />
                  <p className="text-xs font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.primary }}>
                    Serving {siteConfig.cities.map((c) => c.name).join(', ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
