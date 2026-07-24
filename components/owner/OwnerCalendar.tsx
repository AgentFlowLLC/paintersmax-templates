'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import { OWNER, SectionHeader } from './OwnerUI'
import { OWNER_CALENDAR_EVENTS } from '@/lib/owner-mock-data'

const TYPE_COLOR: Record<string, string> = {
  crew: '#2453a6',
  materials: OWNER.accent,
  walkthrough: '#8a5cc4',
  'quote-visit': '#8a5cc4',
  blocked: OWNER.inkSoft,
}

export default function OwnerCalendar() {
  const [monthLabel] = useState('June 2025')

  return (
    <div>
      <SectionHeader eyebrow="Schedule" title="Calendar" subtitle="Every crew day, walkthrough, and material delivery across every job." />

      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full border" style={{ borderColor: OWNER.border, color: OWNER.inkSoft }}>
            <ChevronLeft size={15} />
          </button>
          <span className="text-sm font-semibold px-1" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{monthLabel}</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border" style={{ borderColor: OWNER.border, color: OWNER.inkSoft }}>
            <ChevronRight size={15} />
          </button>
        </div>
        <div className="flex flex-wrap gap-4">
          {[
            { c: '#2453a6', l: 'Crew' },
            { c: OWNER.accent, l: 'Materials' },
            { c: '#8a5cc4', l: 'Walkthrough' },
            { c: OWNER.inkSoft, l: 'Weather Hold' },
          ].map(({ c, l }) => (
            <span key={l} className="flex items-center gap-1.5 text-xs" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
              <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: c }} /> {l}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border overflow-hidden mb-6" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
        <div className="grid grid-cols-7 border-b" style={{ borderColor: OWNER.border }}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="py-2.5 text-center text-xs font-bold uppercase tracking-wide" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {Array.from({ length: 35 }, (_, i) => {
            const dayNum = i + 1 <= 30 ? i + 1 : null
            const fullDate = dayNum ? `2025-06-${String(dayNum).padStart(2, '0')}` : ''
            const events = OWNER_CALENDAR_EVENTS.filter((e) => e.date === fullDate)
            const isToday = dayNum === 23
            return (
              <div key={i} className="min-h-[84px] p-1.5 border-b border-r last:border-r-0" style={{ borderColor: OWNER.border }}>
                {dayNum && (
                  <>
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mb-1"
                      style={{ backgroundColor: isToday ? OWNER.accent : 'transparent', color: isToday ? '#fff' : OWNER.ink, fontFamily: OWNER.body }}
                    >
                      {dayNum}
                    </div>
                    <div className="space-y-1">
                      {events.map((ev) => (
                        <div
                          key={ev.id}
                          className="rounded px-1.5 py-0.5 text-[10px] font-medium truncate text-white"
                          style={{ backgroundColor: TYPE_COLOR[ev.type] ?? OWNER.inkSoft, fontFamily: OWNER.body }}
                          title={`${ev.title} · ${ev.time_range}`}
                        >
                          {ev.title.split('—')[0].trim()}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <h3 className="text-sm font-bold mb-3" style={{ fontFamily: OWNER.display, color: OWNER.ink }}>Upcoming</h3>
      <div className="space-y-2.5">
        {OWNER_CALENDAR_EVENTS.map((ev) => (
          <div key={ev.id} className="rounded-xl border p-4 flex items-start gap-4" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border, borderLeftWidth: 4, borderLeftColor: TYPE_COLOR[ev.type] ?? OWNER.inkSoft }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: OWNER.surface }}>
              <CalendarDays size={16} color={TYPE_COLOR[ev.type] ?? OWNER.inkSoft} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{ev.title}</p>
              <div className="flex flex-wrap gap-3 mt-1 text-xs" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                <span>{ev.day_label}</span>
                <span>{ev.time_range}</span>
                {ev.crew_names && <span>{ev.crew_names}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
