// ─────────────────────────────────────────────────────────────────────────────
// SERVICE CONTENT CONFIG — one entry per service type.
// The dynamic route app/services/[slug]/page.tsx reads from this file.
// Adding a new service = adding a new entry here. No new components needed.
// ─────────────────────────────────────────────────────────────────────────────

export interface WizardQuestion {
  id: string
  label: string
  type: 'stepper' | 'toggle' | 'select'
  options?: string[]
  default_value?: number | boolean | string
  cost_weight: number // multiplier applied to the base estimate
}

export interface ProcessStep {
  title: string
  short: string
  expanded: string
  duration: string
  question?: string // conversational touchpoint question shown on expand
}

export interface FAQItem {
  q: string
  a: string
}

export interface TouchpointConfig {
  sectionId: string
  prompt: string
  type: 'question' | 'tip'
}

export interface ServiceContent {
  slug: string
  title: string
  tagline: string
  heroSubhead: string
  trustStats: string[]
  description: { headline: string; paragraphs: string[] }
  process: ProcessStep[]
  wizard: { baseCost: number; questions: WizardQuestion[] }
  colorStudio: {
    type: 'room' | 'archetype'
    options: string[]
    defaultPalette: { name: string; colors: string[] }
  }
  faq: FAQItem[]
  financingExample: { amount: number; monthly: number; term: number }
  resources: { icon: string; title: string; desc: string }[]
  imageIds: { hero: string; gallery: string[] }
  touchpoints: TouchpointConfig[]
}

export const SERVICE_CONTENT: Record<string, ServiceContent> = {

  'interior-painting': {
    slug: 'interior-painting',
    title: 'Interior Painting',
    tagline: 'Room by Room, Done Right',
    heroSubhead: 'Two coats minimum, premium low-VOC materials, same crew from walkthrough to final punchlist — whether it\'s one accent wall or a full-home repaint.',
    trustStats: ['500+ Interior Projects', '2-Year Warranty', 'Low-VOC Materials', 'Always Answered — Day or Night'],
    description: {
      headline: 'Room by Room, Done Right',
      paragraphs: [
        'Twenty years in, we\'ve learned that interior work lives or dies on prep — patched walls, protected floors, and trim taped clean before a single coat goes on.',
        'Every project gets two coats minimum of premium, low-VOC paint, whether it\'s one accent wall or a full-home repaint. Same crew from walkthrough to final punchlist.',
      ],
    },
    process: [
      { title: 'Dedicated Crew', short: 'Same lead painter from walkthrough to final coat.', expanded: 'You\'ll meet your lead painter at the estimate walkthrough, and they\'ll be on-site every day of the job. No rotating crews, no strangers in your home halfway through.', duration: 'Day 1', question: 'Have you worked with a painting crew before, or is this your first time hiring one?' },
      { title: 'Prep & Masking', short: 'Floors, fixtures, and trim protected before we open a can.', expanded: 'Every floor gets drop cloths. Every fixture, outlet, and trim edge gets taped or masked. Nail holes and hairline cracks get patched and sanded smooth. This step takes longer than most people expect — it\'s also the reason the finish looks the way it does.', duration: '20-30% of total time', question: 'Has your home been painted before, or is this the first time?' },
      { title: 'Two-Coat Application', short: 'Premium, low-VOC materials, no exceptions.', expanded: 'First coat goes on to seal and prime the prepped surface. Second coat builds the color depth and ensures even coverage. We never do one coat and call it done, regardless of what the paint label claims.', duration: '1-2 days per room', question: 'Do you have a paint brand preference, or would you like a recommendation?' },
      { title: 'Daily Cleanup', short: 'Job site cleaned and secured every single day.', expanded: 'At the end of each work day, drop cloths are folded, tools are stored, and your home is walkable and livable — not a construction zone overnight.', duration: 'Every evening' },
      { title: 'Final Punchlist', short: 'A walkthrough with you, not just us.', expanded: 'Before we consider the job complete, we walk every room with you. Any touch-ups, missed spots, or edges that need attention get handled on the spot — not after a follow-up call.', duration: 'Final day' },
      { title: 'Simple Payment', short: 'Deposit to start, balance on completion.', expanded: 'A deposit secures your spot on the schedule. The remaining balance is due only after the final walkthrough is complete and you\'re satisfied. Financing available through Wisetack.', duration: 'On completion', question: 'Are you planning to pay upfront, or would financing be helpful?' },
    ],
    wizard: {
      baseCost: 650,
      questions: [
        { id: 'rooms', label: 'Number of Rooms', type: 'stepper', default_value: 4, cost_weight: 1.0 },
        { id: 'ceilings', label: 'Include Ceilings', type: 'toggle', default_value: true, cost_weight: 0.15 },
        { id: 'trim', label: 'Trim & Crown Molding', type: 'toggle', default_value: true, cost_weight: 0.12 },
        { id: 'closets', label: 'Closets', type: 'toggle', default_value: false, cost_weight: 0.08 },
        { id: 'doors', label: 'Doors', type: 'toggle', default_value: true, cost_weight: 0.10 },
      ],
    },
    colorStudio: {
      type: 'room',
      options: ['Master Bedroom', 'Kitchen', 'Living Room', 'Bathroom', 'Garage', 'Bedroom'],
      defaultPalette: { name: 'Naval + Alabaster', colors: ['#1C3D5A', '#EDEAE2', '#9C7A3C'] },
    },
    faq: [
      { q: 'How long does an average room take?', a: 'Most single rooms are done in a day; a full interior repaint typically runs 3-5 days depending on room count and prep needed.' },
      { q: 'Do I need to move my furniture?', a: 'We move and protect what we can reach — just clear anything fragile or irreplaceable beforehand.' },
      { q: 'Can I supply my own paint?', a: 'Yes, though our warranty covers materials fully only when we supply the paint ourselves.' },
      { q: 'What about the smell?', a: 'We use low-VOC paints by default — minimal odor, safe for occupied homes, and typically undetectable within 24 hours of drying.' },
    ],
    financingExample: { amount: 4000, monthly: 177, term: 24 },
    resources: [
      { icon: '▶️', title: 'Choosing Interior Colors', desc: '4-min video walkthrough of our top palette picks this year.' },
      { icon: '▶️', title: 'Prep Day: What to Expect', desc: 'What our crew does before a single coat goes on.' },
      { icon: '📌', title: 'Pinterest: Interior Ideas', desc: 'A living board of interior painting ideas for homes near you.' },
    ],
    imageIds: { hero: 'int-hero', gallery: ['int-after-1', 'int-after-2', 'int-after-3', 'int-after-4'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "What's the main reason you're thinking about repainting? Moving in, refreshing, getting ready to sell — or something else?", type: 'question' },
      { sectionId: 'description', prompt: 'Which rooms are you considering? Kitchen, bedrooms, living room — or the whole house?', type: 'question' },
      { sectionId: 'process', prompt: "Two coats minimum is our standard — it costs more upfront but means you won't see brush lines or uneven coverage a month later.", type: 'tip' },
      { sectionId: 'wizard', prompt: 'Not sure whether to include ceilings? They add about 15% to a room\'s cost but make the single biggest visual difference.', type: 'tip' },
      { sectionId: 'color-studio', prompt: 'Have you started thinking about colors, or are you still exploring? We can suggest palettes based on your room type.', type: 'question' },
      { sectionId: 'paint-brands', prompt: 'If you\'re stuck between brands, the bigger factor is usually sheen, not brand. What finish are you leaning toward?', type: 'question' },
      { sectionId: 'financing', prompt: 'Worth knowing: checking your rate through Wisetack doesn\'t touch your credit score — it\'s a soft pull.', type: 'tip' },
      { sectionId: 'faq', prompt: 'Is there anything specific about the process that would help you feel more comfortable moving forward?', type: 'question' },
    ],
  },

  'exterior-painting': {
    slug: 'exterior-painting',
    title: 'Exterior Painting',
    tagline: 'Curb Appeal That Holds Up to Weather',
    heroSubhead: 'Full scrape-sand-wash prep, two coats of climate-rated exterior paint, and a crew that builds weather holds into every schedule.',
    trustStats: ['900+ Exteriors Painted', '2-Year Warranty', 'Weather-Aware Scheduling', 'Always Answered — Day or Night'],
    description: {
      headline: 'Curb Appeal That Holds Up to Weather',
      paragraphs: [
        'An exterior repaint has to survive East Texas summers and the occasional ice storm — that\'s why prep matters more out here than almost anywhere else in the house.',
        'Every job starts with a scrape, sand, and pressure wash where needed, then two coats of premium exterior-grade paint rated for our climate. Trim, garage doors, and shutters are quoted separately so you only pay for what you actually want done.',
      ],
    },
    process: [
      { title: 'Dedicated Crew', short: 'Same lead painter from walkthrough to final coat.', expanded: 'Your lead painter walks the property with you before we start and is on-site every day until completion.', duration: 'Day 1', question: 'How long has it been since your home was last painted?' },
      { title: 'Scrape, Sand & Wash', short: 'Every surface prepped before primer.', expanded: 'Loose paint is scraped, rough spots sanded smooth, and the entire surface is pressure-washed to remove dirt, mildew, and oxidation. We don\'t just paint over problems — we fix the surface first.', duration: '1-2 days', question: 'Is your siding peeling or flaking, or just faded?' },
      { title: 'Two-Coat Application', short: 'Climate-rated exterior paint, two coats minimum.', expanded: 'Primer on bare spots, then two full coats of exterior-grade paint rated for UV, humidity, and temperature swings.', duration: '2-4 days' },
      { title: 'Daily Cleanup', short: 'Yard, driveway, and walkways cleared every evening.', expanded: 'Drop cloths pulled, paint cans secured, and your property is accessible and presentable at the end of every work day.', duration: 'Every evening' },
      { title: 'Final Punchlist', short: 'A walkthrough with you, not just us.', expanded: 'We walk the entire exterior with you and address any touch-ups on the spot.', duration: 'Final day' },
      { title: 'Simple Payment', short: 'Deposit to start, balance on completion.', expanded: 'Financing available through Wisetack for larger exterior projects.', duration: 'On completion' },
    ],
    wizard: {
      baseCost: 2400,
      questions: [
        { id: 'stories', label: 'Number of Stories', type: 'stepper', default_value: 2, cost_weight: 0.12 },
        { id: 'sqft', label: 'Approx. Square Footage', type: 'stepper', default_value: 2200, cost_weight: 0.001 },
        { id: 'siding', label: 'Siding Material', type: 'select', options: ['Vinyl', 'Wood', 'Stucco', 'Fiber-Cement', 'Brick (trim only)'], default_value: 'Wood', cost_weight: 1.0 },
        { id: 'scraping', label: 'Needs Scraping First', type: 'toggle', default_value: false, cost_weight: 0.20 },
        { id: 'trim', label: 'Include Trim', type: 'toggle', default_value: true, cost_weight: 0.10 },
        { id: 'garage', label: 'Include Garage Door', type: 'toggle', default_value: true, cost_weight: 0.08 },
        { id: 'shutters', label: 'Include Shutters', type: 'toggle', default_value: false, cost_weight: 0.06 },
      ],
    },
    colorStudio: {
      type: 'archetype',
      options: ['Small Home', 'Ranch-Style', 'Two-Story', 'Townhome / Duplex', 'Front Patio + Fence', 'Large Estate'],
      defaultPalette: { name: 'Naval + Alabaster + Iron Ore', colors: ['#1C3D5A', '#EDEAE2', '#2E2E2E'] },
    },
    faq: [
      { q: 'How long does a full exterior take?', a: 'Most homes run 3-7 days depending on square footage, stories, and how much scraping/prep is needed.' },
      { q: 'What if it rains mid-project?', a: 'We build weather holds into every schedule — your Customer Portal calendar updates automatically if a day gets pushed.' },
      { q: 'Do you paint brick?', a: 'We paint brick trim and accents; full brick body painting is quoted separately due to surface prep requirements.' },
    ],
    financingExample: { amount: 8000, monthly: 349, term: 24 },
    resources: [
      { icon: '▶️', title: 'Choosing Exterior Colors', desc: '5-min video on picking body, trim, and accent colors that last.' },
      { icon: '▶️', title: 'Why We Scrape First', desc: 'What happens when prep gets skipped, and why we never skip it.' },
      { icon: '📌', title: 'Pinterest: Exterior Ideas', desc: 'A living board of exterior color ideas for homes near you.' },
    ],
    imageIds: { hero: 'ext-hero', gallery: ['ext-after-1', 'ext-after-2', 'ext-after-3', 'ext-after-4'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "How long has it been since your home was last painted?", type: 'question' },
      { sectionId: 'description', prompt: "Is the main issue fading, peeling, or just a color you're tired of?", type: 'question' },
      { sectionId: 'process', prompt: "Scrape-and-wash takes longer on wood than vinyl — good prep is the difference between a 3-year and 10-year paint job.", type: 'tip' },
      { sectionId: 'wizard', prompt: "Your property tax statement usually has the exact square footage if you're not sure.", type: 'tip' },
      { sectionId: 'color-studio', prompt: "Which house style looks closest to yours?", type: 'question' },
      { sectionId: 'paint-brands', prompt: "For exteriors, latex almost always outperforms oil under Texas sun.", type: 'tip' },
      { sectionId: 'financing', prompt: "At most exterior project sizes, financing brings it under $350/month.", type: 'tip' },
      { sectionId: 'faq', prompt: "What's your biggest concern — timeline, weather, or something else?", type: 'question' },
    ],
  },

  'cabinet-painting': {
    slug: 'cabinet-painting',
    title: 'Cabinet Painting',
    tagline: 'A Kitchen Transformation Without a Full Remodel',
    heroSubhead: 'Professional spray-applied finish on your existing cabinets — a fraction of the cost and time of a full replacement.',
    trustStats: ['200+ Cabinet Projects', '2-Year Warranty', 'Spray-Applied Finish', 'Always Answered — Day or Night'],
    description: {
      headline: 'A Kitchen Transformation Without a Full Remodel',
      paragraphs: [
        'Cabinet refinishing is one of the highest-impact, lowest-disruption updates you can make — most homeowners are surprised how much it changes the entire room.',
        'We remove all doors and hardware, prep and spray in a controlled environment for a factory-smooth finish, then reinstall with new hardware if you choose. Your kitchen stays usable throughout.',
      ],
    },
    process: [
      { title: 'Dedicated Crew', short: 'Same specialist from estimate to reinstall.', expanded: 'Cabinet refinishing is a specialty — your crew lead has done hundreds of these.', duration: 'Day 1', question: 'Are you updating the hardware too, or keeping your current pulls and hinges?' },
      { title: 'Door Removal & Labeling', short: 'Every door and drawer front cataloged.', expanded: 'Each piece is numbered and mapped so reinstallation is exact. Hinges and hardware are bagged and labeled.', duration: 'Day 1' },
      { title: 'Prep, Prime & Spray', short: 'Factory-smooth finish in a controlled setup.', expanded: 'Doors are degreased, scuff-sanded, primed, then spray-applied with two coats of cabinet-grade enamel for a hard, durable finish that resists chipping and yellowing.', duration: '2-3 days', question: 'Do you have a color in mind, or would you like to see some popular kitchen palettes?' },
      { title: 'Box Painting', short: 'Cabinet frames painted on-site with brush and roller.', expanded: 'While doors cure off-site, we prep and paint the cabinet boxes (the part attached to the wall) in your kitchen.', duration: '1 day' },
      { title: 'Reinstallation', short: 'Doors back, hardware on, aligned and checked.', expanded: 'Everything goes back exactly where it was (or with your new hardware), aligned, and checked for smooth operation.', duration: 'Final day' },
      { title: 'Simple Payment', short: 'Deposit to start, balance on completion.', expanded: 'Financing available through Wisetack.', duration: 'On completion' },
    ],
    wizard: {
      baseCost: 180,
      questions: [
        { id: 'doors', label: 'Number of Cabinet Doors', type: 'stepper', default_value: 24, cost_weight: 1.0 },
        { id: 'drawers', label: 'Number of Drawer Fronts', type: 'stepper', default_value: 8, cost_weight: 0.8 },
        { id: 'hardware', label: 'New Hardware (pulls/knobs)', type: 'toggle', default_value: false, cost_weight: 0.15 },
        { id: 'island', label: 'Includes Island', type: 'toggle', default_value: false, cost_weight: 0.20 },
      ],
    },
    colorStudio: {
      type: 'room',
      options: ['Kitchen Cabinets', 'Bathroom Vanity', 'Laundry Room', 'Built-In Shelving'],
      defaultPalette: { name: 'White Dove + Brass Hardware', colors: ['#EDEAE2', '#9C7A3C', '#1C3D5A'] },
    },
    faq: [
      { q: 'How long until I can use my kitchen?', a: 'Your kitchen stays functional throughout — we work on doors off-site and paint boxes in sections so you always have access to essentials.' },
      { q: 'Will the finish chip?', a: 'We use cabinet-grade enamel designed for high-touch surfaces. With normal use, the finish lasts years without chipping.' },
      { q: 'Can you do two-tone (different color on island)?', a: 'Yes — two-tone kitchens are one of our most popular requests. Navy island with white uppers is trending right now.' },
    ],
    financingExample: { amount: 4200, monthly: 186, term: 24 },
    resources: [
      { icon: '▶️', title: 'Cabinet Painting Process', desc: '3-min walkthrough of our spray-and-reinstall method.' },
      { icon: '▶️', title: 'Choosing Cabinet Colors', desc: 'The 5 most-requested cabinet colors this year.' },
      { icon: '📌', title: 'Pinterest: Cabinet Ideas', desc: 'Kitchen cabinet transformations for inspiration.' },
    ],
    imageIds: { hero: 'cab-hero', gallery: ['cab-after-1', 'cab-after-2', 'cab-after-3'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "Are you updating the color, or is the finish worn/chipping?", type: 'question' },
      { sectionId: 'description', prompt: "Kitchen, bathroom, or both?", type: 'question' },
      { sectionId: 'process', prompt: "Spray-applied finish gives a factory-smooth result brush-and-roller can't match.", type: 'tip' },
      { sectionId: 'wizard', prompt: "Count your doors and drawer fronts — that's the main pricing variable.", type: 'tip' },
      { sectionId: 'color-studio', prompt: "Two-tone kitchens are trending — navy island with white uppers. Interested?", type: 'question' },
      { sectionId: 'faq', prompt: "What's your timeline?", type: 'question' },
    ],
  },

  'pressure-washing': {
    slug: 'pressure-washing',
    title: 'Pressure Washing',
    tagline: 'The First Step to Any Great Paint Job — Or the Only Step You Need',
    heroSubhead: 'Professional-grade pressure washing for driveways, siding, walkways, and decks — standalone or as prep for a repaint.',
    trustStats: ['1,200+ Surfaces Cleaned', '90-Day Guarantee', 'Same-Day Service Available', 'Always Answered — Day or Night'],
    description: {
      headline: 'Clean Surfaces Last Longer — Painted or Not',
      paragraphs: [
        'Pressure washing removes years of dirt, mildew, algae, and oxidation in a single visit. For exterior repaints, it\'s a non-negotiable prep step. As a standalone service, it\'s the fastest way to refresh your home\'s curb appeal without painting at all.',
        'We adjust pressure and nozzle width by surface type — concrete can take aggressive cleaning, vinyl siding and wood decks require a gentler approach to avoid damage.',
      ],
    },
    process: [
      { title: 'Surface Assessment', short: 'Walk the property, identify every surface.', expanded: 'We check surface materials, staining severity, and any fragile areas (windows, landscaping, fixtures) that need protection.', duration: '15-30 min', question: 'What surfaces are you most concerned about — driveway, siding, or something else?' },
      { title: 'Area Protection', short: 'Plants, outlets, and fixtures covered.', expanded: 'Landscaping gets sheeted, electrical outlets get taped, and delicate fixtures are wrapped before we turn on the water.', duration: '30 min' },
      { title: 'Pressure Wash', short: 'Surface-appropriate pressure and detergent.', expanded: 'Concrete gets high-pressure treatment. Siding and wood get a softer wash with mildew-killing detergent. We work systematically section by section.', duration: '2-6 hours' },
      { title: 'Rinse & Inspect', short: 'Final rinse and quality check.', expanded: 'A full rinse clears any remaining detergent, followed by a walkthrough to check for missed spots or areas that need a second pass.', duration: '30-60 min' },
    ],
    wizard: {
      baseCost: 150,
      questions: [
        { id: 'driveway', label: 'Driveway', type: 'toggle', default_value: true, cost_weight: 1.0 },
        { id: 'siding', label: 'House Siding', type: 'toggle', default_value: false, cost_weight: 1.5 },
        { id: 'walkways', label: 'Walkways & Patios', type: 'toggle', default_value: true, cost_weight: 0.6 },
        { id: 'deck', label: 'Deck or Porch', type: 'toggle', default_value: false, cost_weight: 0.8 },
        { id: 'fence', label: 'Fence', type: 'toggle', default_value: false, cost_weight: 0.7 },
      ],
    },
    colorStudio: {
      type: 'archetype',
      options: ['Concrete Driveway', 'Vinyl Siding', 'Wood Deck', 'Brick Walkway'],
      defaultPalette: { name: 'Before → After', colors: ['#8A857D', '#D4CFC5', '#EDEAE2'] },
    },
    faq: [
      { q: 'Can pressure washing damage my siding?', a: 'Not when done right — we adjust pressure by surface type. Vinyl and wood get a softer wash than concrete.' },
      { q: 'How often should I pressure wash?', a: 'Most homes benefit from annual washing, especially in humid East Texas where mildew builds up fast.' },
      { q: 'Is this needed before painting?', a: 'Yes — for exterior repaints, it\'s a required prep step. Paint doesn\'t adhere to dirty or oxidized surfaces.' },
    ],
    financingExample: { amount: 800, monthly: 36, term: 24 },
    resources: [
      { icon: '▶️', title: 'Pressure Washing 101', desc: 'What homeowners should know before hiring.' },
      { icon: '▶️', title: 'Soft Wash vs. Pressure', desc: 'When to use each method on your home.' },
      { icon: '📌', title: 'Pinterest: Curb Appeal', desc: 'Before-and-after pressure washing transformations.' },
    ],
    imageIds: { hero: 'pw-hero', gallery: ['pw-after-1', 'pw-after-2'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "What surfaces need cleaning — driveway, siding, deck, or a combination?", type: 'question' },
      { sectionId: 'description', prompt: "Standalone service, or as prep for a paint job?", type: 'question' },
      { sectionId: 'process', prompt: "We adjust pressure by surface type — concrete can take aggressive cleaning, wood can't.", type: 'tip' },
      { sectionId: 'faq', prompt: "Concerns about plants or surfaces? We protect landscaping before starting.", type: 'question' },
    ],
  },

  'deck-fence-staining': {
    slug: 'deck-fence-staining',
    title: 'Deck & Fence Staining',
    tagline: 'Weather-Sealed Protection That Looks as Good as It Performs',
    heroSubhead: 'Professional stain and seal for decks, fences, pergolas, and outdoor wood structures — extending the life of the wood, not just the look.',
    trustStats: ['400+ Decks & Fences', '1-Year Warranty', 'Weather-Sealed Finish', 'Always Answered — Day or Night'],
    description: {
      headline: 'Protect the Wood, Not Just the Color',
      paragraphs: [
        'East Texas heat and humidity are hard on outdoor wood. A proper stain job isn\'t just cosmetic — it seals the grain against moisture, UV, and rot, extending the life of the structure by years.',
        'We prep with a pressure wash and light sanding, apply a penetrating stain (not a surface film that peels), and seal with a weather-rated topcoat matched to your climate.',
      ],
    },
    process: [
      { title: 'Assessment & Prep', short: 'Pressure wash and sand the surface.', expanded: 'Old stain residue, dirt, and gray weathered wood get cleaned and sanded back to fresh grain.', duration: 'Day 1', question: 'Has your deck/fence been stained before, or is this the first time?' },
      { title: 'Repairs', short: 'Replace damaged boards, tighten hardware.', expanded: 'Any cracked, split, or rotted boards get replaced. Loose nails get pulled and replaced with screws.', duration: 'Day 1' },
      { title: 'Stain Application', short: 'Penetrating stain worked into the grain.', expanded: 'We use a brush-and-back-roll technique that works the stain deep into the wood grain, not just sitting on the surface.', duration: '1-2 days' },
      { title: 'Seal & Cure', short: 'Weather-rated topcoat applied.', expanded: 'A UV-resistant sealer goes on after the stain to lock in color and repel water.', duration: '24-48 hrs cure time' },
    ],
    wizard: {
      baseCost: 4,
      questions: [
        { id: 'deck_sqft', label: 'Deck Square Footage', type: 'stepper', default_value: 300, cost_weight: 1.0 },
        { id: 'fence_linear', label: 'Fence Linear Feet', type: 'stepper', default_value: 0, cost_weight: 0.5 },
        { id: 'repairs', label: 'Board Replacements Needed', type: 'toggle', default_value: false, cost_weight: 0.25 },
        { id: 'pergola', label: 'Includes Pergola', type: 'toggle', default_value: false, cost_weight: 0.30 },
      ],
    },
    colorStudio: {
      type: 'archetype',
      options: ['Cedar Deck', 'Pine Fence', 'Composite Deck', 'Pergola'],
      defaultPalette: { name: 'Honey Cedar + Dark Walnut', colors: ['#9C7A3C', '#5C3A1E', '#3D2712'] },
    },
    faq: [
      { q: 'How often should a deck be re-stained?', a: 'Every 2-3 years in East Texas climate. We\'ll tell you honestly if yours can wait another season.' },
      { q: 'Stain vs. paint for a deck?', a: 'Stain almost always — it penetrates the grain and lets the wood breathe. Paint sits on top and will peel.' },
    ],
    financingExample: { amount: 2400, monthly: 106, term: 24 },
    resources: [
      { icon: '▶️', title: 'Stain Types Explained', desc: 'Transparent, semi-transparent, and solid — which is right for your wood.' },
      { icon: '📌', title: 'Pinterest: Deck Ideas', desc: 'Stained deck inspiration for East Texas backyards.' },
    ],
    imageIds: { hero: 'df-hero', gallery: ['df-after-1', 'df-after-2'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "First stain on new wood, or re-staining weathered wood?", type: 'question' },
      { sectionId: 'description', prompt: "Cedar, pine, or composite? The wood type determines which products work best.", type: 'question' },
      { sectionId: 'process', prompt: "Penetrating stain lasts longer than surface film — it soaks into the grain.", type: 'tip' },
      { sectionId: 'faq', prompt: "What look are you going for — natural grain showing through, or solid color?", type: 'question' },
    ],
  },

  'epoxy-concrete-staining': {
    slug: 'epoxy-concrete-staining',
    title: 'Epoxy & Concrete Staining',
    tagline: 'From Gray Slab to Showroom Floor',
    heroSubhead: 'Professional epoxy coatings and acid stains for garages, patios, basements, and commercial concrete — durable, chemical-resistant, and surprisingly beautiful.',
    trustStats: ['300+ Concrete Projects', '2-Year Warranty', 'Chemical-Resistant Finish', 'Always Answered — Day or Night'],
    description: {
      headline: 'Concrete Doesn\'t Have to Look Like Concrete',
      paragraphs: [
        'A properly coated concrete floor resists tire marks, chemical spills, hot tire pickup, and everyday wear for years — and looks like a showroom doing it.',
        'We diamond-grind the surface for mechanical adhesion (no shortcuts with acid etching), apply a moisture barrier, then build up the coating system layer by layer. Metallic, flake, solid color, or acid stain — each has a different look and durability profile.',
      ],
    },
    process: [
      { title: 'Surface Prep', short: 'Diamond grinding for mechanical bond.', expanded: 'We grind the concrete surface with diamond tooling to create a profile the coating can physically grip — not just chemically bond to. Cracks and joints get filled.', duration: 'Day 1', question: 'Is this a garage, patio, basement, or commercial space?' },
      { title: 'Moisture Barrier', short: 'Vapor barrier applied if needed.', expanded: 'Concrete wicks moisture from below — if a moisture test shows high levels, a vapor barrier goes down first to prevent coating failure.', duration: 'Day 1' },
      { title: 'Base Coat', short: 'First layer of epoxy or stain.', expanded: 'The base coat establishes the primary color and begins building the protective layer.', duration: 'Day 2' },
      { title: 'Flake / Metallic / Detail', short: 'Decorative elements applied.', expanded: 'Vinyl flake broadcast, metallic pigment manipulation, or acid stain development — this is where the floor gets its character.', duration: 'Day 2-3' },
      { title: 'Top Coat & Cure', short: 'Clear polyaspartic or urethane seal.', expanded: 'A clear, UV-stable top coat seals everything and provides the wear surface. Full cure takes 24-72 hours before vehicle traffic.', duration: '24-72 hrs cure' },
    ],
    wizard: {
      baseCost: 6,
      questions: [
        { id: 'sqft', label: 'Square Footage', type: 'stepper', default_value: 450, cost_weight: 1.0 },
        { id: 'finish', label: 'Finish Type', type: 'select', options: ['Solid Color', 'Vinyl Flake', 'Metallic', 'Acid Stain'], default_value: 'Vinyl Flake', cost_weight: 1.0 },
        { id: 'cracks', label: 'Crack Repair Needed', type: 'toggle', default_value: false, cost_weight: 0.15 },
      ],
    },
    colorStudio: {
      type: 'archetype',
      options: ['Garage Floor', 'Patio', 'Basement', 'Commercial'],
      defaultPalette: { name: 'Granite Flake + Clear Coat', colors: ['#6B7B8D', '#1C3D5A', '#D4CFC5'] },
    },
    faq: [
      { q: 'How long before I can park on it?', a: 'Light foot traffic in 24 hours, vehicles in 72 hours typically. We\'ll give you the exact timeline for your specific coating system.' },
      { q: 'Will it peel?', a: 'Not when properly prepped — that\'s why we diamond-grind instead of acid-etch. Mechanical adhesion outlasts chemical adhesion.' },
    ],
    financingExample: { amount: 3200, monthly: 142, term: 24 },
    resources: [
      { icon: '▶️', title: 'Epoxy vs. Polyaspartic', desc: 'Which coating system is right for your space.' },
      { icon: '📌', title: 'Pinterest: Garage Floors', desc: 'Metallic and flake garage floor inspiration.' },
    ],
    imageIds: { hero: 'ep-hero', gallery: ['ep-after-1', 'ep-after-2'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "Garage floor, patio, basement, or commercial space?", type: 'question' },
      { sectionId: 'description', prompt: "Have you seen metallic epoxy floors before? The swirling patterns are stunning.", type: 'question' },
      { sectionId: 'process', prompt: "Diamond-grinding costs more upfront but the coating won't peel in a year.", type: 'tip' },
      { sectionId: 'faq', prompt: "Planning to park on it? Full vehicle traffic is safe after 72 hours.", type: 'tip' },
    ],
  },

  'drywall-repair': {
    slug: 'drywall-repair',
    title: 'Drywall Repair',
    tagline: 'Patch, Texture-Match, and Repaint in One Visit',
    heroSubhead: 'From nail pops to water damage — we fix the wall and paint it so you can\'t tell where the repair was.',
    trustStats: ['600+ Repairs Completed', 'Texture-Matched', 'Same-Day Available', 'Always Answered — Day or Night'],
    description: {
      headline: 'Invisible Repairs, Not Just Covered Holes',
      paragraphs: [
        'The hard part of drywall repair isn\'t cutting and patching — it\'s matching the existing texture and blending the paint so the repair disappears. That\'s what separates a professional job from a DIY patch you can see from across the room.',
        'We handle everything from nail pops and doorknob holes to large sections damaged by water, impact, or settling. Patch, texture-match, prime, and paint — one visit, one crew, one result.',
      ],
    },
    process: [
      { title: 'Damage Assessment', short: 'Determine scope and cause.', expanded: 'We check whether the damage is cosmetic, structural, or moisture-related — the fix depends on the cause, not just the symptom.', duration: '15 min', question: 'Is this damage from water, impact, or just normal wear (nail pops, cracks)?' },
      { title: 'Cut & Patch', short: 'Clean cut, new drywall, taped and mudded.', expanded: 'Damaged material is cut out cleanly, a new piece is fitted, and joints are taped and mudded in layers — typically three coats, each sanded smooth.', duration: '1-3 hours' },
      { title: 'Texture Match', short: 'Existing texture replicated on the patch.', expanded: 'We identify your wall\'s existing texture pattern (knockdown, orange peel, smooth, skip trowel) and replicate it on the repaired area so it blends seamlessly.', duration: '1 hour + dry time' },
      { title: 'Prime & Paint', short: 'Primed, then painted to match.', expanded: 'The patch is primed to seal the new drywall and mud, then painted to match the surrounding wall. We feather the paint edges so there\'s no visible line.', duration: '1-2 hours' },
    ],
    wizard: {
      baseCost: 175,
      questions: [
        { id: 'patches', label: 'Number of Patches', type: 'stepper', default_value: 2, cost_weight: 1.0 },
        { id: 'size', label: 'Largest Patch Size', type: 'select', options: ['Small (fist-sized)', 'Medium (1-2 sq ft)', 'Large (3+ sq ft)', 'Full section'], default_value: 'Medium (1-2 sq ft)', cost_weight: 1.0 },
        { id: 'texture', label: 'Texture Matching Needed', type: 'toggle', default_value: true, cost_weight: 0.30 },
        { id: 'paint', label: 'Paint Color Match', type: 'toggle', default_value: true, cost_weight: 0.20 },
      ],
    },
    colorStudio: {
      type: 'room',
      options: ['Living Room', 'Bedroom', 'Hallway', 'Garage'],
      defaultPalette: { name: 'Match Existing Wall', colors: ['#EDEAE2', '#D4CFC5', '#FAFAF7'] },
    },
    faq: [
      { q: 'Can you match my existing paint color?', a: 'Usually yes — we can color-match from a chip or sample. If the existing paint has faded significantly, we may recommend repainting the full wall for the best blend.' },
      { q: 'How long does a typical repair take?', a: 'Most repairs are done in a single visit (3-6 hours). Large sections or water-damage repairs may need a second day for the mud to cure between coats.' },
    ],
    financingExample: { amount: 600, monthly: 27, term: 24 },
    resources: [
      { icon: '▶️', title: 'When to DIY vs. Hire', desc: 'Which drywall repairs are worth tackling yourself, and which aren\'t.' },
      { icon: '📌', title: 'Pinterest: Wall Repair', desc: 'Before-and-after drywall repair transformations.' },
    ],
    imageIds: { hero: 'dw-hero', gallery: ['dw-after-1'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "What caused the damage — water, impact, settling, or normal wear?", type: 'question' },
      { sectionId: 'description', prompt: "How many patches — one spot, or several rooms?", type: 'question' },
      { sectionId: 'process', prompt: "Texture matching is the hardest part — that's what separates a pro patch from a DIY one.", type: 'tip' },
      { sectionId: 'faq', prompt: "Do you know your wall texture type? Knockdown, orange peel, smooth?", type: 'question' },
    ],
  },

  'custom-texture': {
    slug: 'custom-texture',
    title: 'Custom Texture',
    tagline: 'Walls That Catch Light and Hold Character',
    heroSubhead: 'Knockdown, orange peel, skip trowel, and specialty finishes — applied by hand, not guessed at.',
    trustStats: ['200+ Texture Projects', '2-Year Warranty', 'Hand-Applied Finishes', 'Always Answered — Day or Night'],
    description: {
      headline: 'Texture Is the Detail Most People Feel But Can\'t Name',
      paragraphs: [
        'The right wall texture changes how a room feels — it catches light differently, adds warmth or drama, and gives the space a finished, intentional quality that flat drywall doesn\'t.',
        'We apply textures by hand (knockdown, orange peel, skip trowel, smooth skim coat, and custom patterns) and match existing textures for additions or repairs. Every application is site-mixed and tested on a sample area before we commit to the full wall.',
      ],
    },
    process: [
      { title: 'Texture Selection', short: 'Choose your pattern with a sample test.', expanded: 'We apply test patches of 2-3 texture options on your actual wall so you can see how they look with your lighting before committing.', duration: '30 min', question: 'Do you have an existing texture you want matched, or are you choosing something new?' },
      { title: 'Surface Prep', short: 'Walls cleaned and primed for adhesion.', expanded: 'Surfaces are cleaned, any existing texture issues are addressed, and a bonding primer is applied where needed.', duration: '2-4 hours' },
      { title: 'Texture Application', short: 'Hand-applied in sections for consistency.', expanded: 'Texture compound is mixed on-site and applied section by section to ensure consistent pattern and depth across the entire surface.', duration: '1-2 days' },
      { title: 'Dry, Prime & Paint', short: 'Textured surface sealed and painted.', expanded: 'After full cure, the texture is primed and painted with your chosen color. Two coats as always.', duration: '1 day' },
    ],
    wizard: {
      baseCost: 3,
      questions: [
        { id: 'sqft', label: 'Wall Square Footage', type: 'stepper', default_value: 400, cost_weight: 1.0 },
        { id: 'texture_type', label: 'Texture Type', type: 'select', options: ['Knockdown', 'Orange Peel', 'Skip Trowel', 'Smooth Skim Coat', 'Custom Pattern'], default_value: 'Knockdown', cost_weight: 1.0 },
        { id: 'ceiling', label: 'Include Ceiling Texture', type: 'toggle', default_value: false, cost_weight: 0.40 },
      ],
    },
    colorStudio: {
      type: 'room',
      options: ['Living Room', 'Dining Room', 'Master Bedroom', 'Hallway'],
      defaultPalette: { name: 'Warm White with Texture Depth', colors: ['#EDEAE2', '#D4CFC5', '#FAFAF7'] },
    },
    faq: [
      { q: 'Can you match my existing texture in other rooms?', a: 'Yes — texture matching is one of our core skills. We test on a sample area first to confirm the match before applying.' },
      { q: 'How does textured paint compare to applied texture?', a: 'Textured paint (from a can) creates a very different, usually less refined look. Applied texture gives more control, depth, and consistency.' },
    ],
    financingExample: { amount: 1800, monthly: 80, term: 24 },
    resources: [
      { icon: '▶️', title: 'Texture Types Compared', desc: 'Visual comparison of knockdown, orange peel, skip trowel, and smooth.' },
      { icon: '📌', title: 'Pinterest: Wall Texture', desc: 'Textured wall inspiration for modern and traditional homes.' },
    ],
    imageIds: { hero: 'ct-hero', gallery: ['ct-after-1', 'ct-after-2'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "Matching an existing texture, or choosing something new?", type: 'question' },
      { sectionId: 'description', prompt: "Which rooms? Texture makes the biggest impact where light catches it.", type: 'question' },
      { sectionId: 'process', prompt: "We always test on a sample area first — you see and feel it before we commit.", type: 'tip' },
      { sectionId: 'faq', prompt: "Including ceiling texture too? It's a common add-on.", type: 'question' },
    ],
  },

  'custom-specialty-painting': {
    slug: 'custom-specialty-painting',
    title: 'Custom & Specialty Painting',
    tagline: 'One-of-a-Kind Finishes for Spaces That Deserve It',
    heroSubhead: 'Murals, faux finishes, Venetian plaster, color washing, metallic accents, and techniques you won\'t find in a standard painting contract.',
    trustStats: ['100+ Specialty Projects', 'Artist-Led Crew', 'Custom Quoted', 'Always Answered — Day or Night'],
    description: {
      headline: 'When the Walls Themselves Are the Statement',
      paragraphs: [
        'Specialty painting isn\'t just a different color — it\'s a different skill set entirely. Faux marble, Venetian plaster, metallic glazes, hand-painted murals, and architectural trompe l\'oeil require an artist\'s eye and a craftsman\'s hand.',
        'Every specialty project starts with a consultation where we discuss the vision, create sample boards, and agree on the approach before touching a wall. These projects are quoted individually because no two are alike.',
      ],
    },
    process: [
      { title: 'Vision Consultation', short: 'Discuss the concept and reference imagery.', expanded: 'We sit down with you (in person or over a call) to understand what you\'re envisioning — reference photos, mood boards, color direction, and the feeling you want the space to evoke.', duration: '1-2 hours', question: 'Do you have reference images or inspiration for what you\'re envisioning?' },
      { title: 'Sample Boards', short: 'Physical samples created for your approval.', expanded: 'We create 2-3 sample boards using the actual materials and techniques proposed — you see and touch the finish before we commit to the wall.', duration: '2-5 days' },
      { title: 'Surface Preparation', short: 'Walls prepped for the specific technique.', expanded: 'Different techniques require different prep — Venetian plaster needs a perfectly smooth base, murals need a specific primer, metallic glazes need a sealed surface.', duration: '1 day' },
      { title: 'Application', short: 'Technique applied by our specialty artist.', expanded: 'The lead artist applies the finish in person, working section by section. Most specialty finishes require multiple layers with dry time between.', duration: 'Varies (2-10 days)' },
      { title: 'Seal & Protect', short: 'Protective clear coat where appropriate.', expanded: 'Murals and high-traffic specialty walls get a clear protective seal to guard against scuffs and fading.', duration: 'Final day' },
    ],
    wizard: {
      baseCost: 25,
      questions: [
        { id: 'sqft', label: 'Wall Square Footage', type: 'stepper', default_value: 120, cost_weight: 1.0 },
        { id: 'technique', label: 'Technique', type: 'select', options: ['Venetian Plaster', 'Faux Marble', 'Metallic Glaze', 'Color Wash', 'Mural', 'Other / Custom'], default_value: 'Venetian Plaster', cost_weight: 1.0 },
        { id: 'complexity', label: 'Complexity Level', type: 'select', options: ['Simple (1-2 colors)', 'Moderate (3-4 colors, detail work)', 'Complex (multi-technique, high detail)'], default_value: 'Moderate (3-4 colors, detail work)', cost_weight: 1.0 },
      ],
    },
    colorStudio: {
      type: 'room',
      options: ['Dining Room', 'Foyer', 'Accent Wall', 'Commercial Feature Wall'],
      defaultPalette: { name: 'Gold Leaf + Deep Navy', colors: ['#9C7A3C', '#1C3D5A', '#D4CFC5'] },
    },
    faq: [
      { q: 'How is specialty painting priced?', a: 'Every project is quoted individually after the consultation — there\'s no standard per-square-foot rate because techniques, complexity, and time vary too much.' },
      { q: 'Can you replicate a technique I saw online?', a: 'Usually yes — bring us the reference image and we\'ll create a sample board to confirm we can match it before starting.' },
    ],
    financingExample: { amount: 5000, monthly: 221, term: 24 },
    resources: [
      { icon: '▶️', title: 'Specialty Finishes Explained', desc: 'A visual tour of Venetian plaster, faux marble, and metallic techniques.' },
      { icon: '📌', title: 'Pinterest: Specialty Walls', desc: 'One-of-a-kind wall treatments for inspiration.' },
    ],
    imageIds: { hero: 'cs-hero', gallery: ['cs-after-1', 'cs-after-2'] },
    touchpoints: [
      { sectionId: 'hero', prompt: "What's the vision — Venetian plaster, faux marble, a mural, metallic, or something else?", type: 'question' },
      { sectionId: 'description', prompt: "Do you have reference images? Even a Pinterest screenshot helps.", type: 'question' },
      { sectionId: 'process', prompt: "Every specialty project starts with sample boards — you see the finish before we touch a wall.", type: 'tip' },
      { sectionId: 'faq', prompt: "Residential space or commercial/hospitality feature wall?", type: 'question' },
    ],
  },
}

export function getServiceContent(slug: string): ServiceContent | undefined {
  return SERVICE_CONTENT[slug]
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICE_CONTENT)
}
