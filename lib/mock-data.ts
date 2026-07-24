// ─────────────────────────────────────────────────────────────────────────────
// HERITAGE PAINTING CO. — LONGVIEW, TX
// Mock data structures. Replace API calls here to connect live data.
// ─────────────────────────────────────────────────────────────────────────────

export type WeatherDay = {
  day: string
  date: string
  high: number
  low: number
  humidity: number
  condition: 'sunny' | 'partly-cloudy' | 'cloudy' | 'rain' | 'storm'
  paintingAdvisory: 'optimal' | 'caution' | 'delay'
  advisoryNote: string
}

export type ProjectMilestone = {
  id: string
  label: string
  description: string
  status: 'complete' | 'active' | 'pending'
  completedDate?: string
  estimatedDate?: string
}

export type CalendarEvent = {
  id: string
  date: string
  dayLabel: string
  title: string
  type: 'crew' | 'materials' | 'walkthrough' | 'blocked'
  timeRange: string
  crew?: string
}

export type MessageLog = {
  id: string
  channel: 'email' | 'sms'
  direction: 'inbound' | 'outbound'
  from: string
  subject?: string
  preview: string
  timestamp: string
  read: boolean
}

export type ChatMessage = {
  id: string
  role: 'assistant' | 'user'
  content: string
}

// ── Weather Forecast ─────────────────────────────────────────────────────────
export const WEATHER_FORECAST: WeatherDay[] = [
  {
    day: 'Mon',
    date: 'Jun 23',
    high: 91,
    low: 72,
    humidity: 58,
    condition: 'sunny',
    paintingAdvisory: 'optimal',
    advisoryNote: 'Ideal drying conditions. Low humidity favors latex cure.',
  },
  {
    day: 'Tue',
    date: 'Jun 24',
    high: 89,
    low: 71,
    humidity: 62,
    condition: 'partly-cloudy',
    paintingAdvisory: 'optimal',
    advisoryNote: 'Overcast relief reduces direct UV. Excellent for finish coats.',
  },
  {
    day: 'Wed',
    date: 'Jun 25',
    high: 86,
    low: 70,
    humidity: 74,
    condition: 'cloudy',
    paintingAdvisory: 'caution',
    advisoryNote: 'Rising humidity. Avoid oil-based primers after 2 PM.',
  },
  {
    day: 'Thu',
    date: 'Jun 26',
    high: 82,
    low: 68,
    humidity: 88,
    condition: 'rain',
    paintingAdvisory: 'delay',
    advisoryNote: 'Rain expected 60% chance. Exterior work suspended. Interior prep only.',
  },
  {
    day: 'Fri',
    date: 'Jun 27',
    high: 84,
    low: 69,
    humidity: 81,
    condition: 'cloudy',
    paintingAdvisory: 'caution',
    advisoryNote: 'Post-rain moisture. Surface dry time extended +4 hours.',
  },
  {
    day: 'Sat',
    date: 'Jun 28',
    high: 90,
    low: 71,
    humidity: 61,
    condition: 'sunny',
    paintingAdvisory: 'optimal',
    advisoryNote: 'Back to optimal. Schedule finish coat and quality audit.',
  },
  {
    day: 'Sun',
    date: 'Jun 29',
    high: 93,
    low: 74,
    humidity: 55,
    condition: 'sunny',
    paintingAdvisory: 'optimal',
    advisoryNote: 'Premium conditions. Final walkthrough recommended AM.',
  },
]

// ── Project Milestones ────────────────────────────────────────────────────────
export const PROJECT_MILESTONES: ProjectMilestone[] = [
  {
    id: 'prep',
    label: 'Prep & Washing',
    description: 'Pressure wash, surface cleaning, masking, and protective sheeting.',
    status: 'complete',
    completedDate: 'Jun 16',
  },
  {
    id: 'scraping',
    label: 'Scraping',
    description: 'Manual scraping of peeling paint, sanding rough edges to feather coat.',
    status: 'complete',
    completedDate: 'Jun 18',
  },
  {
    id: 'priming',
    label: 'Priming',
    description: 'Rose City Oil-Bond primer applied to all bare wood and masonry surfaces.',
    status: 'active',
    estimatedDate: 'Jun 26',
  },
  {
    id: 'finish',
    label: 'Finish Coat',
    description: 'Two coats Sherwin-Williams Emerald Exterior in client-selected color palette.',
    status: 'pending',
    estimatedDate: 'Jun 28',
  },
  {
    id: 'audit',
    label: 'Quality Audit',
    description: 'Final visual inspection, touch-ups, debris removal, and client sign-off.',
    status: 'pending',
    estimatedDate: 'Jun 30',
  },
]

// ── Calendar Events ───────────────────────────────────────────────────────────
export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'ce1',
    date: '2025-06-23',
    dayLabel: 'Mon Jun 23',
    title: 'Crew Arrival — Prime Day 1',
    type: 'crew',
    timeRange: '7:00 AM – 5:00 PM',
    crew: 'Lead: J. Martinez + 3',
  },
  {
    id: 'ce2',
    date: '2025-06-24',
    dayLabel: 'Tue Jun 24',
    title: 'Crew Arrival — Prime Day 2',
    type: 'crew',
    timeRange: '7:00 AM – 4:00 PM',
    crew: 'Lead: J. Martinez + 2',
  },
  {
    id: 'ce3',
    date: '2025-06-25',
    dayLabel: 'Wed Jun 25',
    title: 'Material Staging — Finish Coat Delivery',
    type: 'materials',
    timeRange: '8:00 AM – 10:00 AM',
  },
  {
    id: 'ce4',
    date: '2025-06-26',
    dayLabel: 'Thu Jun 26',
    title: 'Weather Hold — Interior Prep Only',
    type: 'blocked',
    timeRange: 'All Day',
  },
  {
    id: 'ce5',
    date: '2025-06-28',
    dayLabel: 'Sat Jun 28',
    title: 'Crew Arrival — Finish Coat Day 1',
    type: 'crew',
    timeRange: '7:00 AM – 6:00 PM',
    crew: 'Lead: J. Martinez + 4',
  },
  {
    id: 'ce6',
    date: '2025-06-30',
    dayLabel: 'Mon Jun 30',
    title: 'Final Walkthrough & Client Sign-Off',
    type: 'walkthrough',
    timeRange: '10:00 AM – 12:00 PM',
  },
]

// ── Message Logs ──────────────────────────────────────────────────────────────
export const MESSAGE_LOGS: MessageLog[] = [
  {
    id: 'm1',
    channel: 'email',
    direction: 'outbound',
    from: 'Rose City Painters',
    subject: 'Your Project Has Started — Welcome to the Portal',
    preview: 'Dear Mr. Harrington, your project at 4821 Spring Hill Rd is now active...',
    timestamp: 'Jun 16, 9:02 AM',
    read: true,
  },
  {
    id: 'm2',
    channel: 'sms',
    direction: 'outbound',
    from: 'Rose City Painters',
    preview: 'Crew en route. ETA 7:15 AM. Lead tech: Jose M. (903) 555-0192',
    timestamp: 'Jun 16, 6:58 AM',
    read: true,
  },
  {
    id: 'm3',
    channel: 'email',
    direction: 'inbound',
    from: 'David Harrington',
    subject: 'Re: Weather Advisory — Delay Notice',
    preview: 'Thanks for the heads up on Thursday. We\'ll be home in the afternoon if needed...',
    timestamp: 'Jun 22, 3:14 PM',
    read: true,
  },
  {
    id: 'm4',
    channel: 'sms',
    direction: 'outbound',
    from: 'Rose City Painters',
    preview: 'Weather alert: Thu Jun 26 exterior work paused. Interior prep continues. No action needed.',
    timestamp: 'Jun 22, 4:00 PM',
    read: true,
  },
  {
    id: 'm5',
    channel: 'email',
    direction: 'outbound',
    from: 'Rose City Painters',
    subject: 'Priming Phase — Day 1 Complete',
    preview: 'All east-facing surfaces primed. Photos attached. Estimated finish coat: Sat Jun 28...',
    timestamp: 'Jun 23, 6:45 PM',
    read: false,
  },
]

// ── Chat Sequences ────────────────────────────────────────────────────────────
export const PUBLIC_CHAT_PROMPTS: ChatMessage[] = [
  {
    id: 'pc1',
    role: 'assistant',
    content:
      'Welcome to Rose City Painters — Tyler\'s premier architectural painters. Ready to transform your property? Start your complimentary consultation and unlock your custom price bracket in under 3 minutes.',
  },
]

export const PORTAL_CHAT_PROMPTS: ChatMessage[] = [
  {
    id: 'pp1',
    role: 'assistant',
    content:
      'Project dashboard loaded. Your priming phase is 68% complete. Thursday exterior work is paused due to 88% humidity — your finish coat is still on schedule for Saturday. Would you like a crew ETA update?',
  },
]

export const DEFLECT_RESPONSE =
  "I specialize exclusively in managing Tyler architectural painting projects. Let's get back to your home transformation."

// ── Color Palette Options ─────────────────────────────────────────────────────
export type PaletteColor = {
  name: string
  hex: string
  collection: string
}

export const PALETTE_SWATCHES: PaletteColor[] = [
  { name: 'Clary Sage', hex: '#8fa88a', collection: 'Sherwin-Williams' },
  { name: 'Creamy', hex: '#f5e6c8', collection: 'Sherwin-Williams' },
  { name: 'Sage', hex: '#9caa8e', collection: 'Benjamin Moore' },
  { name: 'Alabaster', hex: '#edeade', collection: 'Sherwin-Williams' },
  { name: 'Rookwood Dark Green', hex: '#2c4a2e', collection: 'Sherwin-Williams' },
  { name: 'Antique White', hex: '#f4e9d8', collection: 'Benjamin Moore' },
  { name: 'Iron Ore', hex: '#434541', collection: 'Sherwin-Williams' },
  { name: 'Naval', hex: '#223a5e', collection: 'Sherwin-Williams' },
  { name: 'Brick Red', hex: '#8c2d19', collection: 'Rose City Custom' },
  { name: 'Forest Pine', hex: '#1e3f20', collection: 'Rose City Custom' },
]
