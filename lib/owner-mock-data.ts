import type {
  Customer,
  Job,
  Quote,
  Invoice,
  Lead,
  CrewMember,
  OwnerCalendarEvent,
  ReceptionistLog,
  MarketingCampaign,
  QuickBooksSummary,
} from './owner-types'

// ── Customers ─────────────────────────────────────────────────────────────
export const CUSTOMERS: Customer[] = [
  { id: 'c1', painter_id: 'p1', name: 'David Harrington', email: 'dharrington@example.com', phone: '(903) 555-0143', address: '4821 Spring Hill Rd, Tyler, TX 75702', type: 'residential', created_at: '2025-06-10' },
  { id: 'c2', painter_id: 'p1', name: 'Lakeside Commons HOA', email: 'board@lakesidecommons.org', phone: '(903) 555-0198', address: '112 Lake Cherokee Dr, Tyler, TX 75603', type: 'commercial', created_at: '2025-05-22' },
  { id: 'c3', painter_id: 'p1', name: 'Marisol Trevino', email: 'mtrevino@example.com', phone: '(903) 555-0176', address: '208 Judson Rd, Tyler, TX 75605', type: 'residential', created_at: '2025-07-01' },
  { id: 'c4', painter_id: 'p1', name: 'Pine Tree Family Dental', email: 'office@pinetreedental.com', phone: '(903) 555-0132', address: '900 Pine Tree Rd, Tyler, TX 75604', type: 'commercial', created_at: '2025-04-18' },
]

// ── Jobs ──────────────────────────────────────────────────────────────────
export const JOBS: Job[] = [
  { id: 'j1', painter_id: 'p1', customer_id: 'c1', title: 'Full Exterior Repaint — Harrington Residence', status: 'active', scheduled_date: '2025-06-16', total_amount: 8400, created_at: '2025-06-10' },
  { id: 'j2', painter_id: 'p1', customer_id: 'c2', title: 'Clubhouse & Fence Line — Lakeside Commons', status: 'pending', scheduled_date: '2025-07-07', total_amount: 14200, created_at: '2025-06-28' },
  { id: 'j3', painter_id: 'p1', customer_id: 'c3', title: 'Interior Repaint — 3BR', status: 'completed', scheduled_date: '2025-06-02', total_amount: 3100, created_at: '2025-05-20' },
  { id: 'j4', painter_id: 'p1', customer_id: 'c4', title: 'Commercial Exterior Refresh', status: 'pending', scheduled_date: '2025-07-14', total_amount: 6800, created_at: '2025-06-30' },
]

// ── Leads (CRM pipeline) ──────────────────────────────────────────────────
export const LEADS: Lead[] = [
  { id: 'l1', painter_id: 'p1', name: 'Angela Whitfield', email: 'awhitfield@example.com', phone: '(903) 555-0161', address: 'Oak Forest, Tyler, TX', job_type: 'Exterior', message: 'Two-story colonial, wood siding, want a quote before end of month.', status: 'new', source: 'Website Wizard', created_at: '2025-06-24' },
  { id: 'l2', painter_id: 'p1', name: 'Robert Nguyen', email: 'rnguyen@example.com', phone: '(903) 555-0119', job_type: 'Commercial', message: 'Strip mall facade, 4 units, asking for a walkthrough.', status: 'contacted', source: 'AI Receptionist (call)', created_at: '2025-06-22' },
  { id: 'l3', painter_id: 'p1', name: 'Priya Chandran', email: 'pchandran@example.com', phone: '(903) 555-0184', job_type: 'Interior', message: 'Kitchen and living room, moving in next month.', status: 'converted', source: 'Referral — D. Harrington', created_at: '2025-06-18' },
  { id: 'l4', painter_id: 'p1', name: 'Unknown Caller', phone: '(469) 555-0100', job_type: 'Unknown', message: 'Hung up after pricing question, no callback number confirmed.', status: 'lost', source: 'AI Receptionist (call)', created_at: '2025-06-19' },
]

// ── Quotes ────────────────────────────────────────────────────────────────
export const QUOTES: Quote[] = [
  {
    id: 'q1', painter_id: 'p1', customer_id: 'c2', job_id: 'j2', status: 'sent',
    line_items: [
      { description: 'Clubhouse exterior — 2 coats Sherwin-Williams Emerald', quantity: 1, unit_price: 6200, total: 6200 },
      { description: 'Perimeter fence line — stain & seal (640 linear ft)', quantity: 640, unit_price: 8.75, total: 5600 },
      { description: 'Pressure washing — clubhouse + walkways', quantity: 1, unit_price: 900, total: 900 },
    ],
    subtotal: 12700, tax: 1041.25, total: 13741.25, created_at: '2025-06-28',
  },
  {
    id: 'q2', painter_id: 'p1', customer_id: 'c4', job_id: 'j4', status: 'draft',
    line_items: [
      { description: 'Commercial exterior — brick sealant + trim repaint', quantity: 1, unit_price: 5900, total: 5900 },
      { description: 'Signage masking & protection', quantity: 1, unit_price: 350, total: 350 },
    ],
    subtotal: 6250, tax: 512.5, total: 6762.5, created_at: '2025-06-30',
  },
  {
    id: 'q3', painter_id: 'p1', customer_id: 'c1', job_id: 'j1', status: 'accepted',
    line_items: [
      { description: 'Full exterior repaint — Rose City Oil-Bond primer + 2 finish coats', quantity: 1, unit_price: 7800, total: 7800 },
    ],
    subtotal: 7800, tax: 600, total: 8400, created_at: '2025-06-08',
  },
]

// ── Invoices ──────────────────────────────────────────────────────────────
export const INVOICES: Invoice[] = [
  { id: 'inv1', painter_id: 'p1', customer_id: 'c3', job_id: 'j3', quote_id: undefined, amount_due: 3100, amount_paid: 3100, status: 'paid', due_date: '2025-06-09', created_at: '2025-06-02' },
  { id: 'inv2', painter_id: 'p1', customer_id: 'c1', job_id: 'j1', quote_id: 'q3', amount_due: 8400, amount_paid: 4200, status: 'partial', due_date: '2025-07-05', created_at: '2025-06-16' },
  { id: 'inv3', painter_id: 'p1', customer_id: 'c4', job_id: undefined, quote_id: undefined, amount_due: 1200, amount_paid: 0, status: 'overdue', due_date: '2025-06-15', created_at: '2025-05-30' },
]

// ── Crew ──────────────────────────────────────────────────────────────────
export const CREW: CrewMember[] = [
  { id: 'cr1', painter_id: 'p1', name: 'Jose Martinez', role: 'Lead Painter', phone: '(903) 555-0192', active_job_id: 'j1', status: 'on-job' },
  { id: 'cr2', painter_id: 'p1', name: 'Danny Ruiz', role: 'Painter', phone: '(903) 555-0175', active_job_id: 'j1', status: 'on-job' },
  { id: 'cr3', painter_id: 'p1', name: 'Kevin Boateng', role: 'Painter', phone: '(903) 555-0140', status: 'available' },
  { id: 'cr4', painter_id: 'p1', name: 'Sam Alvarado', role: 'Prep / Pressure Wash', phone: '(903) 555-0158', status: 'off-today' },
]

// ── Owner Calendar ────────────────────────────────────────────────────────
export const OWNER_CALENDAR_EVENTS: OwnerCalendarEvent[] = [
  { id: 'oc1', date: '2025-06-23', day_label: 'Mon Jun 23', title: 'Harrington — Prime Day 1', type: 'crew', time_range: '7:00 AM – 5:00 PM', job_id: 'j1', crew_names: 'J. Martinez + 3' },
  { id: 'oc2', date: '2025-06-24', day_label: 'Tue Jun 24', title: 'Harrington — Prime Day 2', type: 'crew', time_range: '7:00 AM – 4:00 PM', job_id: 'j1', crew_names: 'J. Martinez + 2' },
  { id: 'oc3', date: '2025-06-25', day_label: 'Wed Jun 25', title: 'Lakeside Commons — Walkthrough', type: 'quote-visit', time_range: '2:00 PM – 3:00 PM', job_id: 'j2' },
  { id: 'oc4', date: '2025-06-26', day_label: 'Thu Jun 26', title: 'Weather Hold — Interior Prep Only', type: 'blocked', time_range: 'All Day' },
  { id: 'oc5', date: '2025-06-28', day_label: 'Sat Jun 28', title: 'Harrington — Finish Coat Day 1', type: 'crew', time_range: '7:00 AM – 6:00 PM', job_id: 'j1', crew_names: 'J. Martinez + 4' },
  { id: 'oc6', date: '2025-06-30', day_label: 'Mon Jun 30', title: 'Harrington — Final Walkthrough & Sign-Off', type: 'crew', time_range: '10:00 AM – 12:00 PM', job_id: 'j1' },
  { id: 'oc7', date: '2025-07-07', day_label: 'Mon Jul 7', title: 'Lakeside Commons — Crew Start', type: 'crew', time_range: '7:00 AM – 5:00 PM', job_id: 'j2' },
]

// ── Receptionist Logs ─────────────────────────────────────────────────────
export const RECEPTIONIST_LOGS: ReceptionistLog[] = [
  { id: 'rl1', channel: 'call', caller_name: 'Angela Whitfield', caller_phone: '(903) 555-0161', timestamp: 'Jun 24, 11:14 AM', duration_seconds: 184, summary: 'Asked about exterior repaint pricing for a two-story colonial. Requested a callback for a quote.', outcome: 'booked', linked_lead_id: 'l1' },
  { id: 'rl2', channel: 'chat', caller_name: 'Robert Nguyen', timestamp: 'Jun 22, 3:41 PM', summary: 'Commercial strip mall facade, 4 units. Asked about walkthrough availability next week.', outcome: 'needs-follow-up', linked_lead_id: 'l2' },
  { id: 'rl3', channel: 'sms', caller_name: 'David Harrington', caller_phone: '(903) 555-0143', timestamp: 'Jun 22, 4:02 PM', summary: 'Confirmed he received the weather-delay notice, no action needed.', outcome: 'info-only' },
  { id: 'rl4', channel: 'call', caller_name: 'Unknown Caller', caller_phone: '(469) 555-0100', timestamp: 'Jun 19, 9:20 AM', duration_seconds: 41, summary: 'Asked for pricing, hung up when asked for address/callback number.', outcome: 'spam', linked_lead_id: 'l4' },
  { id: 'rl5', channel: 'call', caller_name: 'Priya Chandran', caller_phone: '(903) 555-0184', timestamp: 'Jun 18, 1:15 PM', duration_seconds: 302, summary: 'Referred by David Harrington. Interior repaint, moving in next month. Booked a consultation for Jun 20.', outcome: 'booked', linked_lead_id: 'l3' },
]

// ── Marketing ─────────────────────────────────────────────────────────────
export const MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  { id: 'mc1', name: 'Tyler Exterior — Search', platform: 'google-ads', status: 'active', monthly_budget: 600, spend_mtd: 412, leads_generated: 9, cost_per_lead: 45.78 },
  { id: 'mc2', name: 'Spring Hill Homeowners', platform: 'facebook-ads', status: 'active', monthly_budget: 350, spend_mtd: 298, leads_generated: 5, cost_per_lead: 59.6 },
  { id: 'mc3', name: 'Oak Forest Neighborhood', platform: 'nextdoor', status: 'paused', monthly_budget: 150, spend_mtd: 150, leads_generated: 2, cost_per_lead: 75 },
  { id: 'mc4', name: 'Referral Program', platform: 'referral', status: 'active', monthly_budget: 0, spend_mtd: 0, leads_generated: 3, cost_per_lead: 0 },
]

// ── QuickBooks Surface ────────────────────────────────────────────────────
export const QUICKBOOKS_SUMMARY: QuickBooksSummary = {
  connected: true,
  company_name: 'Rose City Painters',
  last_synced: 'Jun 24, 6:00 AM',
  income_mtd: 15680,
  expenses_mtd: 6240,
  net_mtd: 9440,
  unsynced_invoices: 1,
}
