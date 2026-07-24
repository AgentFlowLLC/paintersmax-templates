'use client'

import { Phone, MessageSquare, MessageCircle } from 'lucide-react'
import { OWNER, SectionHeader, StatCard, StatusBadge } from './OwnerUI'
import { RECEPTIONIST_LOGS } from '@/lib/owner-mock-data'

function ChannelIcon({ channel }: { channel: 'call' | 'chat' | 'sms' }) {
  if (channel === 'call') return <Phone size={15} color={OWNER.accent} />
  if (channel === 'sms') return <MessageSquare size={15} color={OWNER.accent} />
  return <MessageCircle size={15} color={OWNER.accent} />
}

export default function Receptionist() {
  const booked = RECEPTIONIST_LOGS.filter((r) => r.outcome === 'booked').length
  const followUp = RECEPTIONIST_LOGS.filter((r) => r.outcome === 'needs-follow-up').length
  const totalMinutes = Math.round(
    RECEPTIONIST_LOGS.reduce((sum, r) => sum + (r.duration_seconds ?? 0), 0) / 60
  )

  return (
    <div>
      <SectionHeader
        eyebrow="AI Receptionist"
        title="Calls, Chats & Texts"
        subtitle="Every inbound conversation your AI receptionist handled, with a summary and what happened next."
      />

      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Booked" value={String(booked)} tone="good" sub="Converted to a lead or visit" />
        <StatCard label="Needs Follow-Up" value={String(followUp)} tone="warn" sub="A human should call back" />
        <StatCard label="Talk Time" value={`${totalMinutes} min`} sub="This week, calls only" />
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: OWNER.card, borderColor: OWNER.border }}>
        {RECEPTIONIST_LOGS.map((log, idx) => (
          <div
            key={log.id}
            className="p-5 flex items-start gap-4"
            style={{ borderTop: idx === 0 ? 'none' : `1px solid ${OWNER.border}` }}
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: OWNER.accentSoft }}>
              <ChannelIcon channel={log.channel} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-sm font-semibold" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{log.caller_name}</p>
                  <p className="text-xs" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
                    {log.caller_phone ? `${log.caller_phone} · ` : ''}{log.timestamp}
                    {log.duration_seconds ? ` · ${Math.round(log.duration_seconds / 60)} min` : ''}
                  </p>
                </div>
                <StatusBadge status={log.outcome} />
              </div>
              <p className="text-sm mt-2" style={{ fontFamily: OWNER.body, color: OWNER.ink }}>{log.summary}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs mt-4" style={{ fontFamily: OWNER.body, color: OWNER.inkSoft }}>
        Powered by the same AI assistant your customers talk to on the portal — trained only on Rose City Painters's services and service area.
      </p>
    </div>
  )
}
