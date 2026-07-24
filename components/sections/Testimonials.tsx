'use client'

import { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, MessageSquareText } from 'lucide-react'
import { FOUNDATION, Container, SectionHeading, SecondaryButton } from './FoundationUI'

const REVIEWS = [
  { name: 'David Harrington', location: 'Spring Hill', text: 'They repainted our entire two-story exterior in under a week and it still looks flawless three years later. The crew showed up on time every single day.', rating: 5 },
  { name: 'Lakeside Commons HOA', location: 'Lake Cherokee', text: 'We manage 40+ units and they scheduled around our residents without a single complaint. Professional from the first walkthrough to the final invoice.', rating: 5 },
  { name: 'Marisol Trevino', location: 'Tyler', text: 'The color consultation alone was worth it — they helped us pick a palette we never would have found ourselves and it transformed the whole house.', rating: 5 },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 6000)
    return () => clearInterval(id)
  }, [])

  const review = REVIEWS[index]

  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: FOUNDATION.primarySoft }}>
      <Container>
        <SectionHeading eyebrow="Trusted Locally" title="What East Texas Says" align="center" />
        <div className="max-w-2xl mx-auto text-center">
          <MessageSquareText size={28} color={FOUNDATION.accent} className="mx-auto mb-4" />
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill={FOUNDATION.accent} color={FOUNDATION.accent} />)}
          </div>
          <p className="text-lg sm:text-xl leading-relaxed mb-5" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink, fontStyle: 'italic' }}>
            "{review.text}"
          </p>
          <p className="text-sm font-bold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>{review.name}</p>
          <p className="text-xs" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>{review.location}</p>

          <div className="flex items-center justify-center gap-3 mt-8">
            <button onClick={() => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)} className="w-9 h-9 rounded-full flex items-center justify-center border" style={{ borderColor: FOUNDATION.border, backgroundColor: FOUNDATION.card }} aria-label="Previous review">
              <ChevronLeft size={16} color={FOUNDATION.ink} />
            </button>
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => setIndex(i)} aria-label={`Go to review ${i + 1}`} className="w-2 h-2 rounded-full" style={{ backgroundColor: i === index ? FOUNDATION.primary : FOUNDATION.border }} />
            ))}
            <button onClick={() => setIndex((i) => (i + 1) % REVIEWS.length)} className="w-9 h-9 rounded-full flex items-center justify-center border" style={{ borderColor: FOUNDATION.border, backgroundColor: FOUNDATION.card }} aria-label="Next review">
              <ChevronRight size={16} color={FOUNDATION.ink} />
            </button>
          </div>

          <div className="mt-8">
            <SecondaryButton>Read All Reviews on Google</SecondaryButton>
          </div>
        </div>
      </Container>
    </section>
  )
}
