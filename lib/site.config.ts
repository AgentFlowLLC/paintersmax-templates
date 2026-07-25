// ─────────────────────────────────────────────────────────────────────────────
// SITE CONFIG — single source of truth for this painter-client's public site.
// Swap this file (or, later, load it from Supabase by client_id) and the
// entire homepage, service pages, and city pages re-render for a different
// company with zero component changes. This is the mechanism described in
// Blueprint Section 3A and Section 9 (Scaling & Versioning Strategy).
// ─────────────────────────────────────────────────────────────────────────────

export type ServiceSlug =
  | 'interior-painting'
  | 'exterior-painting'
  | 'pressure-washing'
  | 'deck-fence-staining'
  | 'epoxy-concrete-staining'
  | 'drywall-repair'
  | 'custom-texture'
  | 'cabinet-painting'
  | 'custom-specialty-painting'

export interface ServiceConfig {
  slug: ServiceSlug
  title: string
  short: string
  icon: string // lucide-react icon name
  priceRange: string
}

export interface CityConfig {
  name: string
  slug: string
  neighborhoods: string[]
  intro: string
}

export interface BusinessHoursConfig {
  day: string
  hours: string
}

export interface OwnerConfig {
  name: string
  title: string
  // Full street address is kept for internal/licensing records only — see
  // the note in the README about NOT displaying it publicly. Public-facing
  // copy should use city-level location only (already the pattern
  // throughout the Section Library).
  address: string
  phone: string
}

export interface ReceptionistConfig {
  enabled: boolean
  phone_mode: 'new_number' | 'forwarding' | 'ported'
  twilio_number: string
  forward_to: string | null
  persona: { name: string; avatar_url: string; tone: string } | null
}

export const siteConfig = {
  company: {
    name: 'Rose City Painters',
    domain: 'rosecitypainters.com',
    phone: '(903) 234-9876',
    email: 'hello@rosecitypainters.com',
    tagline: 'East Texas\u2019s Premier Architectural Painting Company',
    logoUrl: '/images/rose-city-logo.png',
    foundedYear: 2004, // 20+ years — matches the Foundation theme brief
  },

  // Owner/business record — this is what gets stored in the client's own
  // database row, distinct from any individual customer's profile. See the
  // data-handling notes for why the full address stays out of public UI.
  owner: {
    name: 'Leo Neo',
    title: 'Owner',
    address: '369 Tesla Lane, Tyler, TX 75702',
    phone: '(903) 234-9876',
  } satisfies OwnerConfig,

  services: [
    { slug: 'exterior-painting', title: 'Exterior Painting', short: 'Full-home exteriors, trim, and architectural detail work.', icon: 'Home', priceRange: '$4,800 – $14,000' },
    { slug: 'interior-painting', title: 'Interior Painting', short: 'Room-by-room repaints with premium, low-VOC materials.', icon: 'PaintRoller', priceRange: '$1,800 – $8,500' },
    { slug: 'cabinet-painting', title: 'Cabinet Painting', short: 'Kitchen and bath cabinet refinishing without a full remodel.', icon: 'Kitchen', priceRange: '$2,200 – $6,000' },
    { slug: 'pressure-washing', title: 'Pressure Washing', short: 'Siding, driveways, and walkways, prepped for paint or standalone.', icon: 'Droplets', priceRange: '$350 – $1,200' },
    { slug: 'deck-fence-staining', title: 'Deck & Fence Staining', short: 'Weather-sealed stain and repair for outdoor wood structures.', icon: 'Fence', priceRange: '$600 – $3,200' },
    { slug: 'epoxy-concrete-staining', title: 'Epoxy & Concrete Staining', short: 'Garage floors, patios, and commercial concrete finishes.', icon: 'Layers', priceRange: '$1,200 – $5,500' },
    { slug: 'drywall-repair', title: 'Drywall Repair', short: 'Patch, texture-match, and repaint in one visit.', icon: 'Hammer', priceRange: '$250 – $1,800' },
    { slug: 'custom-texture', title: 'Custom Texture', short: 'Knockdown, orange peel, and specialty wall finishes.', icon: 'Sparkles', priceRange: '$800 – $3,000' },
    { slug: 'custom-specialty-painting', title: 'Custom & Specialty Painting', short: 'Murals, faux finishes, and one-of-a-kind requests.', icon: 'Palette', priceRange: 'Quoted per project' },
  ] satisfies ServiceConfig[],

  hours: [
    { day: 'Monday – Friday', hours: '7:00 AM – 6:00 PM' },
    { day: 'Saturday', hours: '8:00 AM – 2:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ] satisfies BusinessHoursConfig[],

  cities: [
    { name: 'Tyler', slug: 'tyler', neighborhoods: ['Azalea District', 'Old City Park', 'Downtown Tyler'], intro: 'Our home base — proudly serving the Rose City for over twenty years.' },
    { name: 'Whitehouse', slug: 'whitehouse', neighborhoods: ['Whitehouse Estates'], intro: 'Fast-growing, family-first neighborhoods just south of Tyler.' },
    { name: 'Bullard', slug: 'bullard', neighborhoods: ['Bullard Hills'], intro: 'Established homes with mature trees and classic East Texas architecture.' },
    { name: 'Lindale', slug: 'lindale', neighborhoods: ['Lindale Commons', 'Lake Palestine border'], intro: 'Lake-adjacent homes and growing subdivisions just north of Tyler.' },
  ] satisfies CityConfig[],

  theme: {
    themePackId: 'foundation', // see Blueprint Section 8 & 9B
    animationPreset: 'standard' as 'minimal' | 'standard' | 'bold', // Decision #2
  },

  integrations: {
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    googleMapsKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ?? '',
    geminiApiKey: process.env.GEMINI_API_KEY ?? '', // server-side only, never NEXT_PUBLIC_
    falApiKey: process.env.FAL_API_KEY ?? '', // server-side only
  },

  tier: 'max' as 'starter' | 'pro' | 'max', // this demo shows the fullest tier per your instruction — gating comes later

  // Decision (this session): receptionist included on all three tiers.
  // phone_mode defaults to 'forwarding' for this demo instance — in the real
  // signup wizard, the client picks their own setup (Section 7, Q2).
  receptionist: {
    enabled: true,
    phone_mode: 'forwarding',
    twilio_number: '(903) 555-0199',
    forward_to: '(903) 234-9876',
    persona: null, // null = generic "AI Painting Assistant" (Decision #3 default)
  } satisfies ReceptionistConfig,
}

export type SiteConfig = typeof siteConfig
