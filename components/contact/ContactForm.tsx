'use client'

import { useState, type FormEvent } from 'react'
import { FOUNDATION, PrimaryButton } from '@/components/sections/FoundationUI'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? 'Something went wrong. Please try again.')
      }
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border p-8 text-center" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
        <h3 className="text-lg font-bold mb-2" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>Thanks for reaching out!</h3>
        <p className="text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>We'll get back to you as soon as we can.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border p-6 space-y-4" style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}>
      <div>
        <label htmlFor="name" className="text-sm font-semibold block mb-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Name</label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold block mb-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}
        />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold block mb-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Phone</label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-md border px-3 py-2 text-sm"
          style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold block mb-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>Message</label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-md border px-3 py-2 text-sm resize-none"
          style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}
        />
      </div>
      {error && <p className="text-sm" style={{ color: FOUNDATION.danger }}>{error}</p>}
      <PrimaryButton className="w-full justify-center">
        {submitting ? 'Sending…' : 'Send Message'}
      </PrimaryButton>
    </form>
  )
}
