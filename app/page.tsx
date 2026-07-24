'use client'

import { useState } from 'react'
import SiteHeader from '@/components/nav/SiteHeader'
import ConsultationWizard from '@/components/wizard/ConsultationWizard'
import CustomerPortal from '@/components/portal/CustomerPortal'
import AIChatOverlay from '@/components/chat/AIChatOverlay'
import OwnerPortal from '@/components/owner/OwnerPortal'
import HomePage from '@/components/HomePage'

type View = 'storefront' | 'wizard' | 'portal' | 'owner'

export default function Home() {
  const [view, setView] = useState<View>('storefront')

  // The Owner Portal is a separate product surface — PaintersMax's own
  // dashboard, not Heritage's customer-facing site — so it renders as its
  // own full screen with its own sidebar nav, instead of living inside the
  // consumer SiteHeader/AIChatOverlay shell below.
  if (view === 'owner') {
    return <OwnerPortal onExit={() => setView('storefront')} />
  }

  // NOTE: Homepage renders its own Header (Foundation theme). Wizard and
  // Customer Portal render inside the shared SiteHeader below — both are
  // now Foundation-themed too (reskinned in a prior session), so there's
  // no visual seam between any of the four views anymore.
  if (view === 'storefront') {
    return (
      <>
        <HomePage
          onGetEstimate={() => setView('wizard')}
          onOwnerLogin={() => setView('owner')}
          onSignIn={() => setView('portal')}
        />
        <AIChatOverlay view={view} onStartWizard={() => setView('wizard')} />
      </>
    )
  }

  return (
    <>
      {/* Sticky Navigation Shell — Heritage theme, not yet reskinned */}
      <SiteHeader activeView={view} setView={setView} />

      {/* Main Content — padded for fixed header */}
      <div className="pt-16">
        {view === 'wizard' && (
          <ConsultationWizard />
        )}
        {view === 'portal' && (
          <CustomerPortal />
        )}
      </div>

      {/* Floating AI Chat Overlay */}
      <AIChatOverlay
        view={view}
        onStartWizard={view !== 'portal' ? () => setView('wizard') : undefined}
      />
    </>
  )
}
