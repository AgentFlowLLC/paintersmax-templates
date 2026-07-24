// ─────────────────────────────────────────────────────────────────────────────
// AI IMAGE PROMPTS — every placeholder image across all service pages.
// Each entry serves three purposes:
//   1. CSS gradient placeholder visible to visitors right now
//   2. Tooltip text on hover showing the generation prompt
//   3. The actual prompt list to feed Gemini/fal.ai when generating real images
//
// When real images are generated, replace the `gradient` field with a real
// `src` URL pointing to the Cloudinary/Supabase-hosted asset. The component
// checks for `src` first and falls back to `gradient` if absent.
// ─────────────────────────────────────────────────────────────────────────────

export interface ImagePrompt {
  id: string
  service: string
  section: string
  label: string
  prompt: string
  gradient: string
  src?: string // filled once real AI image is generated
}

export const IMAGE_PROMPTS: ImagePrompt[] = [
  // ═══ INTERIOR PAINTING ═══
  { id: 'int-hero', service: 'interior-painting', section: 'hero', label: 'Interior Hero', prompt: 'Professional interior painting crew working in a bright, modern living room with navy accent wall, drop cloths on hardwood floor, painter on ladder cutting in ceiling line, warm natural light from large windows, photorealistic, editorial quality', gradient: 'linear-gradient(135deg, #1C3D5A, #26517A)' },
  { id: 'int-after-1', service: 'interior-painting', section: 'gallery', label: 'Living Room — Navy', prompt: 'Completed interior painting project, modern living room with deep navy walls (Sherwin-Williams Naval), white trim, brass light fixtures, styled furniture, warm evening light, real estate photography style', gradient: 'linear-gradient(135deg, #1C3D5A, #14293E)' },
  { id: 'int-after-2', service: 'interior-painting', section: 'gallery', label: 'Kitchen — Warm White', prompt: 'Freshly painted kitchen with bright alabaster white walls, dark wood cabinets, marble countertops, pendant lighting, clean and bright, architectural photography', gradient: 'linear-gradient(135deg, #EDEAE2, #D4CFC5)' },
  { id: 'int-after-3', service: 'interior-painting', section: 'gallery', label: 'Bedroom — Sage', prompt: 'Serene master bedroom with sage green walls, white bedding, natural wood nightstands, soft morning light through sheer curtains, calming atmosphere, interior design photography', gradient: 'linear-gradient(135deg, #7C9070, #5a6b52)' },
  { id: 'int-after-4', service: 'interior-painting', section: 'gallery', label: 'Bathroom — Charcoal', prompt: 'Modern bathroom with dark charcoal accent wall behind freestanding tub, white tile floor, brass fixtures, spa-like atmosphere, architectural photography', gradient: 'linear-gradient(135deg, #2E2E2E, #1a1a1c)' },

  // ═══ EXTERIOR PAINTING ═══
  { id: 'ext-hero', service: 'exterior-painting', section: 'hero', label: 'Exterior Hero', prompt: 'Professional exterior painting crew on scaffolding painting a two-story craftsman home in East Texas, blue sky, established neighborhood with mature oak trees, warm afternoon light, editorial photography', gradient: 'linear-gradient(135deg, #1C3D5A, #9C7A3C)' },
  { id: 'ext-after-1', service: 'exterior-painting', section: 'gallery', label: 'Two-Story Colonial', prompt: 'Completed exterior repaint of a two-story colonial home, deep navy body with white trim and black shutters, manicured lawn, East Texas landscape, golden hour light, real estate photography', gradient: 'linear-gradient(135deg, #1C3D5A, #14293E)' },
  { id: 'ext-after-2', service: 'exterior-painting', section: 'gallery', label: 'Ranch-Style Home', prompt: 'Freshly painted single-story ranch-style home, warm sage green siding with cream trim, covered front porch, gravel driveway, mature trees, rural East Texas setting, afternoon light', gradient: 'linear-gradient(135deg, #7C9070, #5a6b52)' },
  { id: 'ext-after-3', service: 'exterior-painting', section: 'gallery', label: 'Front Patio + Fence', prompt: 'Charming home with freshly painted front porch and white picket fence, warm gray siding, red front door, hanging plants, welcoming curb appeal, small-town Texas neighborhood', gradient: 'linear-gradient(135deg, #9C7A3C, #7a5f2e)' },
  { id: 'ext-after-4', service: 'exterior-painting', section: 'gallery', label: 'Large Estate', prompt: 'Luxury estate home freshly painted in sophisticated dark charcoal with stone accents and brass house numbers, circular driveway, professional landscaping, twilight exterior photography', gradient: 'linear-gradient(135deg, #2E2E2E, #1a1a1a)' },

  // ═══ CABINET PAINTING ═══
  { id: 'cab-hero', service: 'cabinet-painting', section: 'hero', label: 'Cabinet Hero', prompt: 'Professional painter spraying kitchen cabinets in a modern kitchen, cabinet doors removed and laid on sawhorses in garage workshop, spray gun with fine finish, organized workspace, editorial photography', gradient: 'linear-gradient(135deg, #2B3A42, #1C3D5A)' },
  { id: 'cab-after-1', service: 'cabinet-painting', section: 'gallery', label: 'White Kitchen Cabinets', prompt: 'Stunning kitchen transformation with freshly painted bright white cabinets, brass hardware, marble backsplash, open shelving, modern farmhouse style, interior design photography', gradient: 'linear-gradient(135deg, #EDEAE2, #FFFFFF)' },
  { id: 'cab-after-2', service: 'cabinet-painting', section: 'gallery', label: 'Navy Island', prompt: 'Kitchen with painted navy blue island and white upper cabinets, butcher block countertop on island, pendant lights, two-tone kitchen design, editorial interior photography', gradient: 'linear-gradient(135deg, #1C3D5A, #14293E)' },
  { id: 'cab-after-3', service: 'cabinet-painting', section: 'gallery', label: 'Bathroom Vanity', prompt: 'Refinished bathroom vanity painted in sage green, marble countertop, brass faucet and mirror frame, subway tile, spa-like bathroom, interior photography', gradient: 'linear-gradient(135deg, #7C9070, #5a6b52)' },

  // ═══ PRESSURE WASHING ═══
  { id: 'pw-hero', service: 'pressure-washing', section: 'hero', label: 'Pressure Washing Hero', prompt: 'Professional pressure washing a concrete driveway, dramatic before-after split visible on the surface, high-pressure water fan spray, sunny day, residential home in background, action photography', gradient: 'linear-gradient(135deg, #4A90B8, #1C3D5A)' },
  { id: 'pw-after-1', service: 'pressure-washing', section: 'gallery', label: 'Clean Driveway', prompt: 'Pristine concrete driveway after professional pressure washing, dramatic clean vs dirty contrast at edge, residential home, bright daylight, satisfying transformation photography', gradient: 'linear-gradient(135deg, #D4CFC5, #A9A49C)' },
  { id: 'pw-after-2', service: 'pressure-washing', section: 'gallery', label: 'Clean Siding', prompt: 'Vinyl siding half cleaned by pressure washing showing dramatic before-after split, green algae removal, residential home exterior, bright overcast day, commercial photography', gradient: 'linear-gradient(135deg, #EDEAE2, #C4BFB5)' },

  // ═══ DECK & FENCE STAINING ═══
  { id: 'df-hero', service: 'deck-fence-staining', section: 'hero', label: 'Deck Staining Hero', prompt: 'Professional applying deck stain with a brush to a cedar deck, rich warm wood tones emerging, backyard setting with trees, golden hour light, craftsmanship focus, editorial photography', gradient: 'linear-gradient(135deg, #8B5E3C, #5C3A1E)' },
  { id: 'df-after-1', service: 'deck-fence-staining', section: 'gallery', label: 'Stained Cedar Deck', prompt: 'Beautiful freshly stained cedar deck with outdoor furniture, warm honey-toned wood, backyard with mature trees, string lights, evening atmosphere, lifestyle photography', gradient: 'linear-gradient(135deg, #9C7A3C, #6B5229)' },
  { id: 'df-after-2', service: 'deck-fence-staining', section: 'gallery', label: 'Privacy Fence', prompt: 'Freshly stained wooden privacy fence in dark walnut, neat residential backyard, green lawn, clean lines, afternoon sun casting shadows through fence boards, architectural photography', gradient: 'linear-gradient(135deg, #5C3A1E, #3D2712)' },

  // ═══ EPOXY & CONCRETE STAINING ═══
  { id: 'ep-hero', service: 'epoxy-concrete-staining', section: 'hero', label: 'Epoxy Hero', prompt: 'Professional applying metallic epoxy coating to a garage floor, reflective surface catching light, organized garage with car visible, industrial meets residential, commercial photography', gradient: 'linear-gradient(135deg, #4A4A4A, #1C3D5A)' },
  { id: 'ep-after-1', service: 'epoxy-concrete-staining', section: 'gallery', label: 'Metallic Garage Floor', prompt: 'Stunning metallic epoxy garage floor with swirling silver and blue patterns, organized garage with tools on wall, sports car parked, showroom quality, architectural photography', gradient: 'linear-gradient(135deg, #6B7B8D, #1C3D5A)' },
  { id: 'ep-after-2', service: 'epoxy-concrete-staining', section: 'gallery', label: 'Stained Patio', prompt: 'Acid-stained concrete patio in warm earth tones, outdoor dining table, potted plants, backyard with pergola, Mediterranean feel, lifestyle photography', gradient: 'linear-gradient(135deg, #9C7A3C, #6B5229)' },

  // ═══ DRYWALL REPAIR ═══
  { id: 'dw-hero', service: 'drywall-repair', section: 'hero', label: 'Drywall Hero', prompt: 'Professional applying joint compound to a drywall patch, smooth taping technique, partially finished room, natural light from window, skilled craftsmanship focus, documentary photography', gradient: 'linear-gradient(135deg, #D4CFC5, #A9A49C)' },
  { id: 'dw-after-1', service: 'drywall-repair', section: 'gallery', label: 'Seamless Patch', prompt: 'Wall showing invisible drywall repair and fresh paint, smooth surface with no visible patch lines, professional quality finish, bright room with natural light, detail photography', gradient: 'linear-gradient(135deg, #EDEAE2, #FAFAF7)' },

  // ═══ CUSTOM TEXTURE ═══
  { id: 'ct-hero', service: 'custom-texture', section: 'hero', label: 'Custom Texture Hero', prompt: 'Artisan applying knockdown texture to a wall with a trowel, textured plaster surface in progress, dramatic raking light showing texture depth, skilled craftwork, documentary photography', gradient: 'linear-gradient(135deg, #B89355, #9C7A3C)' },
  { id: 'ct-after-1', service: 'custom-texture', section: 'gallery', label: 'Knockdown Finish', prompt: 'Elegant living room wall with knockdown texture painted in warm white, raking light highlighting texture pattern, modern furniture, sophisticated interior, architectural photography', gradient: 'linear-gradient(135deg, #EDEAE2, #D4CFC5)' },
  { id: 'ct-after-2', service: 'custom-texture', section: 'gallery', label: 'Orange Peel', prompt: 'Close-up of orange peel texture wall finish freshly painted in light gray, even consistent pattern, professional drywall texture, detail macro photography', gradient: 'linear-gradient(135deg, #C4BFB5, #A9A49C)' },

  // ═══ CUSTOM & SPECIALTY PAINTING ═══
  { id: 'cs-hero', service: 'custom-specialty-painting', section: 'hero', label: 'Specialty Hero', prompt: 'Artist painting a decorative faux finish on a dining room wall, Venetian plaster technique, rich warm tones, dramatic lighting, fine art craftsmanship, editorial photography', gradient: 'linear-gradient(135deg, #9C7A3C, #4A1F2B)' },
  { id: 'cs-after-1', service: 'custom-specialty-painting', section: 'gallery', label: 'Faux Marble', prompt: 'Stunning faux marble painted column in a grand foyer, realistic veining technique, chandelier above, luxury residential interior, architectural photography', gradient: 'linear-gradient(135deg, #D4CFC5, #A9A49C)' },
  { id: 'cs-after-2', service: 'custom-specialty-painting', section: 'gallery', label: 'Accent Mural', prompt: 'Hand-painted abstract mural on a living room accent wall, flowing organic shapes in navy and gold, modern furniture, contemporary art meets interior design, editorial photography', gradient: 'linear-gradient(135deg, #1C3D5A, #9C7A3C)' },

  // ═══ SHEEN COMPARISON IMAGES (shared across all services) ═══
  { id: 'sheen-flat', service: 'shared', section: 'paint-brands', label: 'Flat/Matte Sheen', prompt: 'Close-up photograph of a wall painted in flat matte finish in warm gray, showing zero sheen and soft light absorption, raking light from left side, paint finish texture photography, white background border', gradient: 'linear-gradient(135deg, #A9A49C, #8A857D)' },
  { id: 'sheen-eggshell', service: 'shared', section: 'paint-brands', label: 'Eggshell Sheen', prompt: 'Close-up photograph of a wall painted in eggshell finish in warm gray, showing subtle low sheen, slight light reflection, raking light from left side, paint finish texture photography, white background border', gradient: 'linear-gradient(135deg, #B5B0A8, #9C978F)' },
  { id: 'sheen-satin', service: 'shared', section: 'paint-brands', label: 'Satin Sheen', prompt: 'Close-up photograph of a wall painted in satin finish in warm gray, showing moderate sheen with visible light reflection, raking light from left side, paint finish texture photography, white background border', gradient: 'linear-gradient(135deg, #C4BFB7, #ABA69E)' },
  { id: 'sheen-semigloss', service: 'shared', section: 'paint-brands', label: 'Semi-Gloss Sheen', prompt: 'Close-up photograph of trim painted in semi-gloss finish in warm gray, showing high sheen with strong light reflection, raking light from left side, paint finish texture photography, white background border', gradient: 'linear-gradient(135deg, #D4CFC7, #BBB6AE)' },
]

export function getImagesByService(serviceSlug: string): ImagePrompt[] {
  return IMAGE_PROMPTS.filter(p => p.service === serviceSlug || p.service === 'shared')
}

export function getImageById(id: string): ImagePrompt | undefined {
  return IMAGE_PROMPTS.find(p => p.id === id)
}
