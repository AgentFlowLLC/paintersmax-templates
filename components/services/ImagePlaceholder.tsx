'use client'

import { useState } from 'react'
import type { ImagePrompt } from '@/lib/image-prompts'

export default function ImagePlaceholder({
  image,
  className = '',
  aspectRatio = '4/3',
}: {
  image: ImagePrompt
  className?: string
  aspectRatio?: string
}) {
  const [showPrompt, setShowPrompt] = useState(false)

  // If a real AI-generated image exists, show it instead of the gradient
  if (image.src) {
    return (
      <div className={`relative rounded-xl overflow-hidden ${className}`} style={{ aspectRatio }}>
        <img src={image.src} alt={image.label} className="w-full h-full object-cover" />
        <span className="absolute bottom-2 left-2 bg-black/55 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
          {image.label}
        </span>
      </div>
    )
  }

  return (
    <div
      className={`relative rounded-xl overflow-hidden cursor-help ${className}`}
      style={{ aspectRatio, background: image.gradient }}
      onMouseEnter={() => setShowPrompt(true)}
      onMouseLeave={() => setShowPrompt(false)}
    >
      <span className="absolute bottom-2 left-2 bg-black/55 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
        {image.label}
      </span>

      {/* Tooltip showing the AI generation prompt — doubles as the spec
          for what to feed Gemini/fal.ai when generating the real image */}
      {showPrompt && (
        <div className="absolute inset-0 bg-black/80 p-4 flex flex-col justify-end">
          <p className="text-[10px] font-bold uppercase tracking-wide mb-1" style={{ color: '#9C7A3C' }}>
            AI Image Prompt
          </p>
          <p className="text-[11px] text-white/90 leading-relaxed line-clamp-6" style={{ fontFamily: 'var(--font-inter)' }}>
            {image.prompt}
          </p>
        </div>
      )}
    </div>
  )
}
