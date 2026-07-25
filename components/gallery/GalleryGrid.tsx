'use client'

import { useState } from 'react'
import { Container, FOUNDATION } from '@/components/sections/FoundationUI'
import ImagePlaceholder from '@/components/services/ImagePlaceholder'
import { IMAGE_PROMPTS, getImagesByService } from '@/lib/image-prompts'
import { siteConfig } from '@/lib/site.config'

const GALLERY_IMAGES = IMAGE_PROMPTS.filter((img) => img.section === 'gallery')

export default function GalleryGrid() {
  const [activeSlug, setActiveSlug] = useState<string>('all')
  const { services } = siteConfig

  const filtered =
    activeSlug === 'all'
      ? GALLERY_IMAGES
      : getImagesByService(activeSlug).filter((img) => img.section === 'gallery')

  return (
    <Container>
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        <button
          onClick={() => setActiveSlug('all')}
          className="px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all"
          style={{
            borderColor: activeSlug === 'all' ? FOUNDATION.primary : FOUNDATION.border,
            backgroundColor: activeSlug === 'all' ? FOUNDATION.primary : 'transparent',
            color: activeSlug === 'all' ? '#fff' : FOUNDATION.ink,
            fontFamily: FOUNDATION.body,
          }}
        >
          All Projects
        </button>
        {services.map((s) => (
          <button
            key={s.slug}
            onClick={() => setActiveSlug(s.slug)}
            className="px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all"
            style={{
              borderColor: activeSlug === s.slug ? FOUNDATION.primary : FOUNDATION.border,
              backgroundColor: activeSlug === s.slug ? FOUNDATION.primary : 'transparent',
              color: activeSlug === s.slug ? '#fff' : FOUNDATION.ink,
              fontFamily: FOUNDATION.body,
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="text-center text-sm" style={{ fontFamily: FOUNDATION.body, color: FOUNDATION.inkSoft }}>
          No projects in this category yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((img) => (
            <ImagePlaceholder key={img.id} image={img} />
          ))}
        </div>
      )}
    </Container>
  )
}
