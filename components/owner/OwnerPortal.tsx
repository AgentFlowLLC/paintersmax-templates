'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import OwnerSidebar, { type OwnerSection } from './OwnerSidebar'
import { OWNER } from './OwnerUI'
import Dashboard from './Dashboard'
import Receptionist from './Receptionist'
import CRM from './CRM'
import QuotesInvoices from './QuotesInvoices'
import OwnerCalendar from './OwnerCalendar'
import CrewScheduling from './CrewScheduling'
import Marketing from './Marketing'
import Billing from './Billing'
import { createClient } from '@/lib/supabase/client'
import type { RecentFeedback } from '@/app/dashboard/page'

type Props = {
  onExit?: () => void
  businessName?: string
  recentFeedback?: RecentFeedback[]
}

export default function OwnerPortal({ onExit, businessName, recentFeedback }: Props) {
  const [section, setSection] = useState<OwnerSection>('dashboard')
  const router = useRouter()

  const handleExit = async () => {
    if (onExit) {
      onExit()
      return
    }
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: OWNER.surface }}>
      <OwnerSidebar active={section} setActive={setSection} onExit={handleExit} businessName={businessName} />
      <main className="flex-1 min-w-0 p-5 lg:p-8 max-w-5xl">
        {section === 'dashboard' && <Dashboard navigate={setSection} businessName={businessName} recentFeedback={recentFeedback} />}
        {section === 'receptionist' && <Receptionist />}
        {section === 'crm' && <CRM />}
        {section === 'quotes-invoices' && <QuotesInvoices />}
        {section === 'calendar' && <OwnerCalendar />}
        {section === 'crew' && <CrewScheduling />}
        {section === 'marketing' && <Marketing />}
        {section === 'billing' && <Billing />}
      </main>
    </div>
  )
}
