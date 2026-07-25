'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { MessageSquare, X } from 'lucide-react'
import { FOUNDATION } from '@/components/sections/FoundationUI'

export default function FeedbackWidget() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (pathname.startsWith('/dashboard') || pathname === '/portal') {
    return null
  }

  const handleClose = () => {
    setOpen(false)
    setSubmitted(false)
    setError(null)
    setMessage('')
    setEmail('')
  }

  const handleSubmit = async () => {
    if (!message.trim()) return
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, email, pageUrl: pathname }),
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

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Leave feedback"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105"
        style={{ backgroundColor: FOUNDATION.primary }}
      >
        <MessageSquare size={20} color="#FAFAF7" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-4 sm:pr-6 sm:pb-6">
          <div className="absolute inset-0 bg-black/30" onClick={handleClose} />
          <div
            className="relative w-full max-w-sm rounded-xl shadow-2xl p-5 border"
            style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}
          >
            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute top-3 right-3 p-1 rounded-full"
              style={{ color: FOUNDATION.inkSoft }}
            >
              <X size={16} />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <p className="text-sm font-semibold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
                  Thanks for the feedback!
                </p>
                <p className="text-xs mt-1" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
                  We read every submission.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-sm font-bold mb-3" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
                  Something wrong with this page? Tell us.
                </h2>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  placeholder="What's on your mind?"
                  className="w-full rounded-md border px-3 py-2 text-sm resize-none"
                  style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (optional)"
                  className="w-full rounded-md border px-3 py-2 text-sm mt-2"
                  style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}
                />
                {error && <p className="text-xs mt-2" style={{ color: FOUNDATION.danger }}>{error}</p>}
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !message.trim()}
                  className="w-full rounded-md py-2 text-sm font-semibold mt-3 disabled:opacity-60"
                  style={{ backgroundColor: FOUNDATION.primary, color: '#FAFAF7', fontFamily: FOUNDATION.body }}
                >
                  {submitting ? 'Sending…' : 'Send Feedback'}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
