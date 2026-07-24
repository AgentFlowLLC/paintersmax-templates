'use client'

import { useState, useEffect } from 'react'
import { Palette, X, RotateCcw } from 'lucide-react'
import { FOUNDATION } from './FoundationUI'

// Curated, pre-validated palettes only — never a free-form color picker.
// Every primary here is dark enough to carry white hero text safely; every
// pairing has been checked for contrast. This is what makes it safe to let
// visitors experiment: nothing they pick can produce an unreadable page.
// (Blueprint Section 4A — fixes the readability risk flagged against the
// original ZIP 1 ThemeWidget, which rewrote raw CSS vars with no such check.)
const CURATED_PALETTES = [
  { id: 'foundation', name: 'Foundation Navy', primary: '#1C3D5A', accent: '#9C7A3C' },
  { id: 'slate-copper', name: 'Slate & Copper', primary: '#2B3A42', accent: '#B5651D' },
  { id: 'forest-gold', name: 'Forest & Gold', primary: '#1F3A2E', accent: '#C9A227' },
  { id: 'charcoal-sage', name: 'Charcoal & Sage', primary: '#2E2E2E', accent: '#7C9070' },
  { id: 'burgundy-cream', name: 'Burgundy & Brass', primary: '#4A1F2B', accent: '#D4A24C' },
]

export default function ColorPreviewWidget({
  onPaletteChange,
}: {
  onPaletteChange?: (paletteId: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('foundation')

  const applyPalette = (paletteId: string) => {
    const palette = CURATED_PALETTES.find((p) => p.id === paletteId)
    if (!palette) return
    // Client-side, ephemeral CSS custom property swap — no database write.
    // Currently demonstrated on the Hero + Trust Bar; extending this same
    // var(--fx-primary, ...) fallback pattern to the rest of the Section
    // Library is a fast follow-up, not a new build (see chat notes).
    document.documentElement.style.setProperty('--fx-primary', palette.primary)
    document.documentElement.style.setProperty('--fx-accent', palette.accent)
    setActiveId(paletteId)
    onPaletteChange?.(paletteId)
    // Session-only memory (Section 4B) — survives navigation this visit,
    // clears when the tab closes. Signed-in persistence is a backend step.
    try {
      sessionStorage.setItem('pmx_previewed_palette', paletteId)
    } catch {
      // sessionStorage unavailable (e.g. private browsing) — preview still
      // works for this page view, it just won't persist across navigation.
    }
  }

  const reset = () => applyPalette('foundation')

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('pmx_previewed_palette')
      if (saved) applyPalette(saved)
    } catch {
      // no-op — default palette stands
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div
          className="mb-3 w-72 rounded-xl border shadow-xl p-4"
          style={{ backgroundColor: FOUNDATION.card, borderColor: FOUNDATION.border }}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold" style={{ fontFamily: FOUNDATION.display, color: FOUNDATION.ink }}>
              Try a Different Look
            </p>
            <button onClick={() => setOpen(false)} aria-label="Close"><X size={16} color={FOUNDATION.inkSoft} /></button>
          </div>
          <p className="text-xs mb-3" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
            Just for you, just for now — nothing is saved until you sign in.
          </p>
          <div className="space-y-2">
            {CURATED_PALETTES.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPalette(p.id)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left border-2 transition-colors"
                style={{
                  borderColor: activeId === p.id ? p.primary : FOUNDATION.border,
                  backgroundColor: activeId === p.id ? `${p.primary}0D` : 'transparent',
                }}
              >
                <span className="flex shrink-0">
                  <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.primary }} />
                  <span className="w-4 h-4 rounded-full -ml-1.5" style={{ backgroundColor: p.accent }} />
                </span>
                <span className="text-xs font-semibold" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.ink }}>{p.name}</span>
              </button>
            ))}
          </div>
          {activeId !== 'foundation' && (
            <button onClick={reset} className="w-full flex items-center justify-center gap-1.5 mt-3 pt-3 border-t text-xs font-semibold" style={{ borderColor: FOUNDATION.border, fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
              <RotateCcw size={12} /> Reset to default
            </button>
          )}
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105"
        style={{ backgroundColor: 'var(--fx-primary, ' + FOUNDATION.primary + ')' }}
        aria-label="Preview color themes"
      >
        <Palette size={22} color="#fff" />
      </button>
    </div>
  )
}
