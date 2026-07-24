'use client'

import { useRef, useState, useCallback } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { FOUNDATION } from './FoundationUI'

export default function BeforeAfterSlider({
  beforeLabel = 'Before',
  afterLabel = 'After',
  beforeGradient,
  afterGradient,
  className = '',
}: {
  beforeLabel?: string
  afterLabel?: string
  beforeGradient: string
  afterGradient: string
  className?: string
}) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, pct)))
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[4/3] rounded-xl overflow-hidden select-none cursor-ew-resize ${className}`}
      onMouseDown={(e) => { dragging.current = true; updateFromClientX(e.clientX) }}
      onMouseMove={(e) => { if (dragging.current) updateFromClientX(e.clientX) }}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
      onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
    >
      {/* After (full width, base layer) */}
      <div className="absolute inset-0" style={{ background: afterGradient }} />
      <span className="absolute bottom-3 right-3 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.55)', color: '#fff' }}>
        {afterLabel}
      </span>

      {/* Before — full-size layer clipped with clip-path, so it never needs
          to know the container's pixel width (robust on resize and SSR,
          unlike a fixed-width inner div computed from a ref). */}
      <div className="absolute inset-0" style={{ background: beforeGradient, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.55)', color: '#fff' }}>
          {beforeLabel}
        </span>
      </div>

      {/* Handle */}
      <div className="absolute inset-y-0" style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
        <div className="absolute inset-y-0 w-0.5" style={{ backgroundColor: '#fff' }} />
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 w-9 h-9 rounded-full flex items-center justify-center shadow-lg"
          style={{ backgroundColor: '#fff' }}
        >
          <MoveHorizontal size={16} color={FOUNDATION.primary} />
        </div>
      </div>
    </div>
  )
}
