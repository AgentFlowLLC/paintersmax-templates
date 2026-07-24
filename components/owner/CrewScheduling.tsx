'use client'

import { Phone } from 'lucide-react'
import { OWNER, SectionHeader, StatusBadge } from './OwnerUI'
import { CREW, JOBS } from '@/lib/owner-mock-data'

function jobTitle(id?: string) {
  if (!id) return null
  return JOBS.find((j) => j.id === id)?.title ?? null
}

export default function CrewScheduling() {
  const onJob = CREW.filter((c) => c.status === 'on-job').length
  const available = CREW.filter((c) => c.status === 'available').length

  return (
    <div>
      <SectionHeader eyebrow="Team" title="Crew" subtitle="Who's assigned where, and who's free to add to a job." />

      <div className="flex gap-3 mb-6 text-sm" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
        <span><strong style={{ color: OWNER.ink }}>{onJob}</strong> on a job today</span>
        <span>·</span>
        <span><strong style={{ color: OWNER.ink }}>{available}</strong> available</span>
        <span>·</span>
        <span><strong style={{ color: OWNER.ink }}>{CREW.length}</strong> total crew</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CREW.map((c) => {
          const job = jobTitle(c.active_job_id)
          return (
            <div key={c.id} className="rounded-xl border p-5" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{c.name}</p>
                  <p className="text-xs mt-0.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>{c.role}</p>
                </div>
                <StatusBadge status={c.status} />
              </div>
              {job && (
                <p className="text-xs mt-3 pt-3 border-t" style={{ fontFamily: OWNER.body, color: OWNER.ink, borderColor: OWNER.border }}>
                  Currently on: <span style={{ color: OWNER.inkSoft }}>{job}</span>
                </p>
              )}
              <p className="text-xs mt-2 flex items-center gap-1.5" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                <Phone size={12} /> {c.phone}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
