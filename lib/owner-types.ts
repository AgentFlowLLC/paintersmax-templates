// ─────────────────────────────────────────────────────────────────────────────
// OWNER PORTAL — TYPE DEFINITIONS
// These match the base interfaces already defined for PaintersMaxMVP (Painter,
// Customer, Job, Quote, LineItem, Invoice, Lead) so the real Supabase schema
// only has to be written once. New types below extend that same set for the
// v1 Owner Portal scope: receptionist logs, crew scheduling, marketing, and
// the QuickBooks surface.
// ─────────────────────────────────────────────────────────────────────────────

export interface Painter {
  id: string
  user_id: string
  business_name: string
  email: string
  phone: string
  address: string
  logo_url?: string
  subscription_tier: 'starter' | 'pro' | 'elite' | 'custom'
  stripe_customer_id?: string
  created_at: string
}

export interface Customer {
  id: string
  painter_id: string
  name: string
  email: string
  phone: string
  address: string
  type: 'residential' | 'commercial'
  created_at: string
}

export interface Job {
  id: string
  painter_id: string
  customer_id: string
  title: string
  description?: string
  status: 'pending' | 'active' | 'completed' | 'cancelled'
  scheduled_date?: string
  total_amount?: number
  created_at: string
}

export interface LineItem {
  description: string
  quantity: number
  unit_price: number
  total: number
}

export interface Quote {
  id: string
  painter_id: string
  customer_id: string
  job_id?: string
  line_items: LineItem[]
  subtotal: number
  tax: number
  total: number
  status: 'draft' | 'sent' | 'accepted' | 'rejected'
  pdf_url?: string
  created_at: string
}

export interface Invoice {
  id: string
  painter_id: string
  customer_id: string
  job_id?: string
  quote_id?: string
  amount_due: number
  amount_paid: number
  status: 'unpaid' | 'partial' | 'paid' | 'overdue'
  due_date?: string
  pdf_url?: string
  created_at: string
}

export interface Lead {
  id: string
  painter_id: string
  name: string
  email?: string
  phone: string
  address?: string
  job_type?: string
  message?: string
  status: 'new' | 'contacted' | 'converted' | 'lost'
  source?: string
  created_at: string
}

// ── New for the Owner Portal ──────────────────────────────────────────────

export interface CrewMember {
  id: string
  painter_id: string
  name: string
  role: string
  phone: string
  active_job_id?: string
  status: 'on-job' | 'available' | 'off-today'
}

export interface OwnerCalendarEvent {
  id: string
  date: string
  day_label: string
  title: string
  type: 'crew' | 'materials' | 'walkthrough' | 'blocked' | 'quote-visit'
  time_range: string
  job_id?: string
  crew_names?: string
}

export interface ReceptionistLog {
  id: string
  channel: 'call' | 'chat' | 'sms'
  caller_name: string
  caller_phone?: string
  timestamp: string
  duration_seconds?: number
  summary: string
  outcome: 'booked' | 'info-only' | 'needs-follow-up' | 'spam'
  linked_lead_id?: string
}

export interface MarketingCampaign {
  id: string
  name: string
  platform: 'google-ads' | 'facebook-ads' | 'nextdoor' | 'organic' | 'referral'
  status: 'active' | 'paused'
  monthly_budget: number
  spend_mtd: number
  leads_generated: number
  cost_per_lead: number
}

export interface QuickBooksSummary {
  connected: boolean
  company_name: string
  last_synced: string
  income_mtd: number
  expenses_mtd: number
  net_mtd: number
  unsynced_invoices: number
}
