'use client'

import Header from './sections/Header'
import Hero from './sections/Hero'
import TrustBar from './sections/TrustBar'
import ServicesGrid from './sections/ServicesGrid'
import WhyUsProcess from './sections/WhyUsProcess'
import ProjectShowcase from './sections/ProjectShowcase'
import Testimonials from './sections/Testimonials'
import CostCalculator from './sections/CostCalculator'
import ServiceAreasWeather from './sections/ServiceAreasWeather'
import FinancingTeaser from './sections/FinancingTeaser'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'
import ColorPreviewWidget from './sections/ColorPreviewWidget'

// This is the Section Library assembly pattern from Blueprint Section 9D —
// a client's homepage is an ordered config, not a hardcoded page. For this
// demo the config lives inline as a lookup below; in production this array
// comes from client_config.homepage_sections in Supabase, so a different
// painter-client can reorder or drop sections with zero component changes.
const HOMEPAGE_SECTIONS = [
  'hero',
  'trust-bar',
  'services-grid',
  'why-us-process',
  'project-showcase',
  'testimonials',
  'cost-calculator',
  'service-areas-weather',
  'financing-teaser',
  'final-cta',
] as const

type Props = {
  onGetEstimate?: () => void
  onOwnerLogin?: () => void
  onSignIn?: () => void
}

export default function HomePage({ onGetEstimate, onOwnerLogin, onSignIn }: Props) {
  const SECTION_MAP: Record<(typeof HOMEPAGE_SECTIONS)[number], React.ReactNode> = {
    hero: <Hero onGetEstimate={onGetEstimate} />,
    'trust-bar': <TrustBar />,
    'services-grid': <ServicesGrid />,
    'why-us-process': <WhyUsProcess />,
    'project-showcase': <ProjectShowcase />,
    testimonials: <Testimonials />,
    'cost-calculator': <CostCalculator />,
    'service-areas-weather': <ServiceAreasWeather />,
    'financing-teaser': <FinancingTeaser />,
    'final-cta': <FinalCTA onGetEstimate={onGetEstimate} />,
  }

  return (
    <div style={{ backgroundColor: '#FAFAF7' }}>
      <Header onOwnerLogin={onOwnerLogin} onSignIn={onSignIn} />
      {HOMEPAGE_SECTIONS.map((key) => (
        <div key={key}>{SECTION_MAP[key]}</div>
      ))}
      <Footer />
      <ColorPreviewWidget />
    </div>
  )
}
