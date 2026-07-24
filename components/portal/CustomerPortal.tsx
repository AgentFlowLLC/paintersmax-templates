'use client'

import { useState } from 'react'
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Circle,
  ArrowRight,
  Mail,
  MessageSquare,
  CalendarDays,
  Star,
  ChevronLeft,
  ChevronRight,
  Upload,
  Eye,
  Brush,
  ExternalLink,
} from 'lucide-react'
import {
  WEATHER_FORECAST,
  PROJECT_MILESTONES,
  CALENDAR_EVENTS,
  MESSAGE_LOGS,
  PALETTE_SWATCHES,
  type WeatherDay,
} from '@/lib/mock-data'
import AITouchpoint from '@/components/shared/AITouchpoint'
import { FOUNDATION } from '@/components/sections/FoundationUI'

const TOUCHPOINT_THEME = {
  ink: FOUNDATION.ink,
  inkSoft: FOUNDATION.inkSoft,
  primary: FOUNDATION.primary,
  accent: FOUNDATION.accent,
  accentSoft: FOUNDATION.accentSoft,
  card: FOUNDATION.card,
  border: FOUNDATION.border,
  bodyFont: FOUNDATION.body,
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const PROJECT_STATUS = 'active' as 'active' | 'complete'

function WeatherIcon({ condition, size = 20 }: { condition: WeatherDay['condition']; size?: number }) {
  switch (condition) {
    case 'sunny':         return <Sun size={size} color="#9C7A3C" />
    case 'partly-cloudy': return <Cloud size={size} color="#7a9baf" />
    case 'cloudy':        return <Cloud size={size} color="#6b7280" />
    case 'rain':          return <CloudRain size={size} color="#5580a0" />
    case 'storm':         return <AlertTriangle size={size} color="#B23B3B" />
  }
}

function AdvisoryBadge({ level }: { level: WeatherDay['paintingAdvisory'] }) {
  const map = {
    optimal: { bg: '#dcfce7', text: '#15803d', label: 'Optimal' },
    caution: { bg: '#fef9c3', text: '#92400e', label: 'Caution' },
    delay:   { bg: '#fee2e2', text: '#991b1b', label: 'Delay' },
  }
  const s = map[level]
  return (
    <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ backgroundColor: s.bg, color: s.text, fontFamily: 'var(--font-inter)' }}>
      {s.label}
    </span>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function CustomerPortal() {
  const [activeTab, setActiveTab] = useState<'overview' | 'messages' | 'studio' | 'calendar'>('overview')
  const [calendarMonth, setCalendarMonth] = useState(5) // June (0-indexed)
  const [hoveredSwatch, setHoveredSwatch] = useState<number | null>(null)
  const [selectedSwatch, setSelectedSwatch] = useState<number>(9)
  const [dragOver, setDragOver] = useState(false)
  const [portalAnswers, setPortalAnswers] = useState<Record<string, string>>({})
  const handlePortalAnswer = (contextId: string, answer: string) => setPortalAnswers(prev => ({ ...prev, [contextId]: answer }))

  const tabs = [
    { id: 'overview',  label: 'Overview' },
    { id: 'messages',  label: 'Messages' },
    { id: 'studio',    label: 'Rose City Studio' },
    { id: 'calendar',  label: 'Calendar' },
  ] as const

  return (
    <div className="min-h-screen bg-[#F3ECE0]">
      {/* Portal Header */}
      <div className="bg-[#1C3D5A] border-b-4 border-[#9C7A3C] px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-[#9C7A3C] text-xs font-semibold tracking-widest uppercase mb-1" style={{ fontFamily: 'var(--font-inter)' }}>
              Rose City Client Portal
            </p>
            <h1 className="text-2xl font-bold text-[#FAFAF7]" style={{ fontFamily: 'var(--font-fraunces)' }}>
              Harrington Residence — 4821 Spring Hill Rd
            </h1>
            <p className="text-[#FAFAF7]/60 text-sm mt-0.5" style={{ fontFamily: 'var(--font-inter)' }}>
              Tyler, TX 75702 · Project #LV-2025-0617
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#FAFAF7]/10 rounded-full px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-[#9C7A3C] pulse-dot" />
              <span className="text-[#FAFAF7] text-xs font-medium" style={{ fontFamily: 'var(--font-inter)' }}>
                {PROJECT_STATUS === 'complete' ? 'Project Complete' : 'Active · Priming Phase'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-[#E3E0D8] sticky top-16 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="px-6 py-4 text-sm font-semibold border-b-2 transition-all duration-300 whitespace-nowrap"
                style={{
                  borderColor: activeTab === tab.id ? '#1C3D5A' : 'transparent',
                  color: activeTab === tab.id ? '#1C3D5A' : '#64707C',
                  fontFamily: 'var(--font-inter)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Milestone Track */}
            <section>
              <h2 className="text-xl font-bold text-[#14293E] mb-5" style={{ fontFamily: 'var(--font-fraunces)' }}>
                Visual Milestone Track
              </h2>
              <div className="bg-white rounded-xl border border-[#E3E0D8] p-6 shadow-sm overflow-x-auto">
                <div className="flex items-start gap-0 min-w-max">
                  {PROJECT_MILESTONES.map((m, idx) => (
                    <div key={m.id} className="flex items-start gap-0">
                      <div className="flex flex-col items-center gap-2" style={{ minWidth: '160px' }}>
                        {/* Node */}
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-md"
                          style={{
                            backgroundColor: m.status === 'complete' ? '#1C3D5A' : m.status === 'active' ? '#FAFAF7' : '#F3ECE0',
                            borderColor: m.status === 'complete' ? '#1C3D5A' : m.status === 'active' ? '#1C3D5A' : '#E3E0D8',
                          }}
                        >
                          {m.status === 'complete' && <CheckCircle2 size={20} color="#FAFAF7" />}
                          {m.status === 'active' && <div className="w-3 h-3 rounded-full bg-[#1C3D5A] pulse-dot" />}
                          {m.status === 'pending' && <Circle size={16} color="#E3E0D8" />}
                        </div>
                        {/* Label */}
                        <div className="text-center px-2">
                          <div
                            className="text-xs font-bold mb-1"
                            style={{
                              color: m.status === 'complete' ? '#1C3D5A' : m.status === 'active' ? '#14293E' : '#64707C',
                              fontFamily: 'var(--font-inter)',
                            }}
                          >
                            {m.label}
                          </div>
                          {m.status === 'complete' && (
                            <div className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>Done {m.completedDate}</div>
                          )}
                          {m.status === 'active' && (
                            <div className="text-xs text-[#9C7A3C] font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>In Progress</div>
                          )}
                          {m.status === 'pending' && (
                            <div className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>Est. {m.estimatedDate}</div>
                          )}
                        </div>
                      </div>
                      {/* Connector */}
                      {idx < PROJECT_MILESTONES.length - 1 && (
                        <div className="flex items-center self-start mt-5" style={{ width: '40px' }}>
                          <div className="flex-1 h-0.5" style={{ backgroundColor: PROJECT_MILESTONES[idx + 1].status === 'pending' && m.status !== 'active' ? '#E3E0D8' : '#1C3D5A' }} />
                          <ArrowRight size={12} color={PROJECT_MILESTONES[idx + 1].status === 'pending' ? '#E3E0D8' : '#1C3D5A'} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Weather + Google Review (if complete) side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Weather */}
              <div className="lg:col-span-3">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-[#14293E]" style={{ fontFamily: 'var(--font-fraunces)' }}>
                    7-Day Climate Advisory — East Texas
                  </h2>
                  <div className="flex items-center gap-2 bg-[#fee2e2] rounded-full px-3 py-1.5">
                    <AlertTriangle size={13} color="#991b1b" />
                    <span className="text-[#991b1b] text-xs font-semibold" style={{ fontFamily: 'var(--font-inter)' }}>
                      Thu Jun 26 — Exterior Work Paused
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                  {WEATHER_FORECAST.map((day, idx) => (
                    <div
                      key={day.day}
                      className="bg-white rounded-xl border border-[#E3E0D8] p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                      style={{ borderColor: day.paintingAdvisory === 'delay' ? '#fca5a5' : day.paintingAdvisory === 'caution' ? '#fde68a' : '#E3E0D8' }}
                    >
                      <span className="text-xs font-bold text-[#1B2B3A] uppercase" style={{ fontFamily: 'var(--font-inter)' }}>{day.day}</span>
                      <span className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>{day.date}</span>
                      <WeatherIcon condition={day.condition} size={24} />
                      <div className="text-center">
                        <div className="text-sm font-bold text-[#1B2B3A]" style={{ fontFamily: 'var(--font-inter)' }}>{day.high}° / {day.low}°</div>
                        <div className="flex items-center justify-center gap-1 mt-1">
                          <Droplets size={10} color="#5580a0" />
                          <span className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>{day.humidity}%</span>
                        </div>
                      </div>
                      <AdvisoryBadge level={day.paintingAdvisory} />
                    </div>
                  ))}
                </div>

                {/* Warning ribbon */}
                <div className="mt-4 bg-[#fef9c3] border border-[#fde68a] rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle size={18} color="#92400e" className="flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#92400e] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>Humidity Advisory — Wednesday &amp; Thursday</p>
                    <p className="text-[#78350f] text-xs mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
                      East Texas humidity peaks at 88% on Thu Jun 26. All exterior latex applications have been rescheduled. Interior prep work will continue uninterrupted. Your Sat Jun 28 finish coat remains on track.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <AITouchpoint
              pageContext="Overview — Project Status"
              entityName="Rose City Painters"
              promptQuestion="How's the project looking so far based on what you've seen? Any concerns before the next phase?"
              promptType="question"
              previousAnswers={portalAnswers}
              onAnswer={handlePortalAnswer}
              theme={TOUCHPOINT_THEME}
            />

            {/* Google Review CTA — only shown when project complete */}
            {PROJECT_STATUS === 'complete' && (
              <section className="bg-[#1C3D5A] rounded-xl p-8 text-center border-2 border-[#9C7A3C]">
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={22} fill="#9C7A3C" color="#9C7A3C" />
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-[#FAFAF7] mb-2" style={{ fontFamily: 'var(--font-fraunces)' }}>
                  Your Project is Complete — Thank You!
                </h3>
                <p className="text-[#FAFAF7]/70 text-sm mb-6 max-w-md mx-auto" style={{ fontFamily: 'var(--font-inter)' }}>
                  We&apos;d be honored if you shared your experience. Your review helps East Texas homeowners find trusted craftsmanship.
                </p>
                <a
                  href="https://g.page/r/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-[#9C7A3C] hover:bg-[#B89355] text-[#14293E] px-10 py-4 rounded-lg font-bold text-base transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Leave a Google Review
                  <ExternalLink size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </section>
            )}
          </div>
        )}

        {/* ── MESSAGES TAB ── */}
        {activeTab === 'messages' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#14293E]" style={{ fontFamily: 'var(--font-fraunces)' }}>
                Omnichannel Message Hub
              </h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9C7A3C]" />
                <span className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>
                  {MESSAGE_LOGS.filter(m => !m.read).length} unread
                </span>
              </div>
            </div>

            <AITouchpoint
              pageContext="Messages — Omnichannel Hub"
              entityName="Rose City Painters"
              promptQuestion="Want to send a quick message to your crew, or ask about anything specific to your project?"
              promptType="question"
              previousAnswers={portalAnswers}
              onAnswer={handlePortalAnswer}
              theme={TOUCHPOINT_THEME}
            />

            <div className="space-y-3">
              {MESSAGE_LOGS.map((msg) => (
                <div
                  key={msg.id}
                  className="bg-white rounded-xl border border-[#E3E0D8] p-5 flex items-start gap-5 hover:shadow-md transition-all duration-300 cursor-pointer"
                  style={{ borderLeftWidth: 4, borderLeftColor: msg.channel === 'email' ? '#1C3D5A' : '#9C7A3C' }}
                >
                  {/* Channel icon */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: msg.channel === 'email' ? '#1C3D5A' : '#9C7A3C' }}
                  >
                    {msg.channel === 'email'
                      ? <Mail size={16} color="#FAFAF7" />
                      : <MessageSquare size={16} color="#FAFAF7" />
                    }
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <span
                          className="text-sm font-semibold"
                          style={{ color: msg.direction === 'outbound' ? '#1C3D5A' : '#9C7A3C', fontFamily: 'var(--font-inter)' }}
                        >
                          {msg.from}
                        </span>
                        {msg.subject && (
                          <span className="ml-2 text-sm font-medium text-[#1B2B3A]" style={{ fontFamily: 'var(--font-inter)' }}>
                            — {msg.subject}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>{msg.timestamp}</span>
                        {!msg.read && (
                          <div className="w-2 h-2 rounded-full bg-[#9C7A3C]" />
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-[#64707C] mt-1 truncate" style={{ fontFamily: 'var(--font-inter)' }}>
                      {msg.preview}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span
                        className="text-xs font-medium uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: msg.channel === 'email' ? '#1C3D5A' + '15' : '#9C7A3C' + '15',
                          color: msg.channel === 'email' ? '#1C3D5A' : '#9C7A3C',
                          fontFamily: 'var(--font-inter)',
                        }}
                      >
                        {msg.channel}
                      </span>
                      <span
                        className="text-xs font-medium uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: msg.direction === 'outbound' ? '#E3E0D8' : '#FAFAF7',
                          color: '#64707C',
                          fontFamily: 'var(--font-inter)',
                        }}
                      >
                        {msg.direction}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Review trigger */}
            {PROJECT_STATUS === 'complete' && (
              <div className="mt-6 bg-[#9C7A3C]/10 rounded-xl border-2 border-[#9C7A3C] p-6 flex items-center gap-5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#9C7A3C" color="#9C7A3C" />)}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-[#14293E] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>Your project is complete!</p>
                  <p className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>Share your experience with the Tyler community.</p>
                </div>
                <a
                  href="https://g.page/r/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#1C3D5A] text-[#FAFAF7] px-5 py-2.5 rounded-lg font-semibold text-xs hover:bg-[#26517A] transition-all duration-300"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Review Us <ExternalLink size={12} />
                </a>
              </div>
            )}
          </div>
        )}

        {/* ── HERITAGE STUDIO TAB ── */}
        {activeTab === 'studio' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#14293E] mb-1" style={{ fontFamily: 'var(--font-fraunces)' }}>
                Rose City Visual Studio
              </h2>
              <p className="text-[#64707C] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                Preview Your Canvas Before We Touch The Walls
              </p>
            </div>

            <AITouchpoint
              pageContext="Rose City Studio — Color Exploration"
              entityName="Rose City Painters"
              promptQuestion="Thinking about trying a different color direction? Tell us what you're drawn to and we'll help narrow it down."
              promptType="question"
              previousAnswers={portalAnswers}
              onAnswer={handlePortalAnswer}
              theme={TOUCHPOINT_THEME}
            />

            {/* Before / After split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {/* Before */}
              <div className="bg-white rounded-xl border border-[#E3E0D8] overflow-hidden shadow-sm">
                <div className="bg-[#F3ECE0] border-b border-[#E3E0D8] px-4 py-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#64707C] uppercase tracking-wider" style={{ fontFamily: 'var(--font-inter)' }}>
                    Original — Current State
                  </span>
                  <Eye size={14} color="#64707C" />
                </div>
                <div className="relative">
                  <img
                    src="/images/before-house.png"
                    alt="Current state of property before painting"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="bg-[#1B2B3A]/70 text-[#FAFAF7] text-xs px-3 py-1 rounded-full" style={{ fontFamily: 'var(--font-inter)' }}>
                      Before
                    </span>
                  </div>
                </div>
              </div>

              {/* After — color masked preview */}
              <div className="bg-white rounded-xl border border-[#E3E0D8] overflow-hidden shadow-sm">
                <div className="bg-[#1C3D5A]/10 border-b border-[#E3E0D8] px-4 py-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1C3D5A] uppercase tracking-wider" style={{ fontFamily: 'var(--font-inter)' }}>
                    Rose City Preview — {PALETTE_SWATCHES[selectedSwatch].name}
                  </span>
                  <Brush size={14} color="#1C3D5A" />
                </div>
                <div className="relative">
                  <img
                    src="/images/after-house.png"
                    alt="Rose City color preview of property after painting"
                    className="w-full h-64 object-cover transition-all duration-500"
                    style={{ filter: `hue-rotate(${selectedSwatch * 20}deg) saturate(1.1)` }}
                  />
                  {/* Color overlay mask */}
                  <div
                    className="absolute inset-0 opacity-20 mix-blend-hue transition-all duration-500"
                    style={{ backgroundColor: PALETTE_SWATCHES[selectedSwatch].hex }}
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-white shadow" style={{ backgroundColor: PALETTE_SWATCHES[selectedSwatch].hex }} />
                    <span className="bg-[#1C3D5A]/80 text-[#FAFAF7] text-xs px-3 py-1 rounded-full" style={{ fontFamily: 'var(--font-inter)' }}>
                      After — {PALETTE_SWATCHES[selectedSwatch].name}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Color palette */}
            <div className="bg-white rounded-xl border border-[#E3E0D8] p-6 shadow-sm mb-6">
              <h3 className="font-bold text-[#14293E] text-base mb-1" style={{ fontFamily: 'var(--font-fraunces)' }}>
                Rose City Color Collection
              </h3>
              <p className="text-xs text-[#64707C] mb-5" style={{ fontFamily: 'var(--font-inter)' }}>
                Click any swatch to apply it to the preview
              </p>
              <div className="flex flex-wrap gap-3">
                {PALETTE_SWATCHES.map((swatch, idx) => (
                  <button
                    key={swatch.name}
                    onClick={() => setSelectedSwatch(idx)}
                    onMouseEnter={() => setHoveredSwatch(idx)}
                    onMouseLeave={() => setHoveredSwatch(null)}
                    className="relative flex flex-col items-center gap-1.5 transition-transform duration-300 hover:-translate-y-1"
                    title={swatch.name}
                  >
                    <div
                      className="w-10 h-10 rounded-full border-2 shadow-md transition-all duration-300"
                      style={{
                        backgroundColor: swatch.hex,
                        borderColor: selectedSwatch === idx ? '#1C3D5A' : 'transparent',
                        transform: selectedSwatch === idx ? 'scale(1.2)' : hoveredSwatch === idx ? 'scale(1.1)' : 'scale(1)',
                      }}
                    />
                    {(hoveredSwatch === idx || selectedSwatch === idx) && (
                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#1B2B3A] text-[#FAFAF7] text-xs px-2.5 py-1 rounded whitespace-nowrap shadow-lg z-10" style={{ fontFamily: 'var(--font-inter)' }}>
                        {swatch.name}
                      </div>
                    )}
                    {selectedSwatch === idx && (
                      <CheckCircle2 size={12} color="#1C3D5A" />
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#64707C] mt-4" style={{ fontFamily: 'var(--font-inter)' }}>
                Selected: <strong style={{ color: '#14293E' }}>{PALETTE_SWATCHES[selectedSwatch].name}</strong> — {PALETTE_SWATCHES[selectedSwatch].collection}
              </p>
            </div>

            {/* Upload your own photo */}
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer ${dragOver ? 'border-[#1C3D5A] bg-[#1C3D5A]/5' : 'border-[#E3E0D8] hover:border-[#1C3D5A]/50'}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={() => setDragOver(false)}
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-[#F3ECE0] rounded-full flex items-center justify-center">
                  <Upload size={22} color="#64707C" />
                </div>
                <div>
                  <p className="font-semibold text-[#1B2B3A] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                    Upload Your Own Property Photo
                  </p>
                  <p className="text-xs text-[#64707C] mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
                    Drag &amp; drop or click to upload · JPG, PNG · Max 10MB
                  </p>
                </div>
                <span className="text-xs text-[#1C3D5A] font-medium border border-[#1C3D5A] rounded-full px-4 py-1.5 hover:bg-[#1C3D5A] hover:text-[#FAFAF7] transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
                  Choose File
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ── CALENDAR TAB ── */}
        {activeTab === 'calendar' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#14293E]" style={{ fontFamily: 'var(--font-fraunces)' }}>
                Project Schedule — June 2025
              </h2>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center rounded-full border border-[#E3E0D8] hover:border-[#1C3D5A] text-[#64707C] hover:text-[#1C3D5A] transition-all duration-300">
                  <ChevronLeft size={16} />
                </button>
                <span className="text-sm font-semibold text-[#1B2B3A] px-2" style={{ fontFamily: 'var(--font-inter)' }}>
                  June 2025
                </span>
                <button className="w-8 h-8 flex items-center justify-center rounded-full border border-[#E3E0D8] hover:border-[#1C3D5A] text-[#64707C] hover:text-[#1C3D5A] transition-all duration-300">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <AITouchpoint
              pageContext="Calendar — Project Schedule"
              entityName="Rose City Painters"
              promptQuestion="Need to request a schedule change, or have a question about an upcoming date?"
              promptType="question"
              previousAnswers={portalAnswers}
              onAnswer={handlePortalAnswer}
              theme={TOUCHPOINT_THEME}
            />

            {/* Legend */}
            <div className="flex flex-wrap gap-5 mb-6">
              {[
                { color: '#1C3D5A', label: 'Crew Arrival' },
                { color: '#9C7A3C', label: 'Material Staging' },
                { color: '#9C7A3C', label: 'Client Walkthrough' },
                { color: '#6b7280', label: 'Weather / Blocked' },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
                  <span className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="bg-white rounded-xl border border-[#E3E0D8] overflow-hidden shadow-sm">
              {/* Day headers */}
              <div className="grid grid-cols-7 border-b border-[#E3E0D8]">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <div key={d} className="py-3 text-center text-xs font-bold text-[#64707C] uppercase tracking-wide" style={{ fontFamily: 'var(--font-inter)' }}>
                    {d}
                  </div>
                ))}
              </div>

              {/* Days grid — June 2025 starts on Sunday */}
              <div className="grid grid-cols-7">
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 0 + 1 // June starts on Sunday at col 0
                  const actualDay = i + 1
                  const inMonth = actualDay >= 1 && actualDay <= 30
                  const dayNum = inMonth ? actualDay : null
                  const fullDate = dayNum ? `2025-06-${String(dayNum).padStart(2, '0')}` : ''
                  const events = CALENDAR_EVENTS.filter(e => e.date === fullDate)
                  const isToday = dayNum === 23

                  return (
                    <div
                      key={i}
                      className="min-h-[90px] p-2 border-b border-r border-[#E3E0D8] last:border-r-0 transition-colors duration-200 hover:bg-[#FAFAF7]"
                      style={{ borderColor: '#E3E0D8' }}
                    >
                      {dayNum && (
                        <>
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mb-1.5"
                            style={{
                              backgroundColor: isToday ? '#1C3D5A' : 'transparent',
                              color: isToday ? '#FAFAF7' : '#64707C',
                              fontFamily: 'var(--font-inter)',
                            }}
                          >
                            {dayNum}
                          </div>
                          <div className="space-y-1">
                            {events.map((ev) => {
                              const typeColors = {
                                crew: { bg: '#1C3D5A', text: '#FAFAF7' },
                                materials: { bg: '#9C7A3C', text: '#FAFAF7' },
                                walkthrough: { bg: '#9C7A3C', text: '#14293E' },
                                blocked: { bg: '#6b7280', text: '#FAFAF7' },
                              }
                              const c = typeColors[ev.type]
                              return (
                                <div
                                  key={ev.id}
                                  className="rounded px-1.5 py-0.5 text-xs font-medium truncate transition-opacity duration-200 hover:opacity-80 cursor-pointer"
                                  style={{ backgroundColor: c.bg, color: c.text, fontFamily: 'var(--font-inter)' }}
                                  title={`${ev.title} · ${ev.timeRange}`}
                                >
                                  {ev.title.split('—')[0].trim()}
                                </div>
                              )
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Event list */}
            <div className="mt-6 space-y-3">
              <h3 className="font-bold text-[#14293E] text-base" style={{ fontFamily: 'var(--font-fraunces)' }}>
                Upcoming Schedule
              </h3>
              {CALENDAR_EVENTS.map((ev) => {
                const typeColors = {
                  crew: { accent: '#1C3D5A', bg: '#1C3D5A' + '12' },
                  materials: { accent: '#9C7A3C', bg: '#9C7A3C' + '12' },
                  walkthrough: { accent: '#9C7A3C', bg: '#9C7A3C' + '20' },
                  blocked: { accent: '#6b7280', bg: '#6b7280' + '12' },
                }
                const c = typeColors[ev.type]
                return (
                  <div
                    key={ev.id}
                    className="bg-white rounded-xl border border-[#E3E0D8] p-4 flex items-start gap-4 hover:shadow-md transition-all duration-300"
                    style={{ borderLeftWidth: 4, borderLeftColor: c.accent }}
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: c.bg }}>
                      <CalendarDays size={18} color={c.accent} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#1B2B3A] text-sm" style={{ fontFamily: 'var(--font-inter)' }}>{ev.title}</p>
                      <div className="flex flex-wrap gap-3 mt-1">
                        <span className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>{ev.dayLabel}</span>
                        <span className="text-xs text-[#64707C]" style={{ fontFamily: 'var(--font-inter)' }}>{ev.timeRange}</span>
                        {ev.crew && <span className="text-xs text-[#1C3D5A] font-medium" style={{ fontFamily: 'var(--font-inter)' }}>{ev.crew}</span>}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
