'use client'

import { useState } from 'react'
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

type Props = {
  onExit: () => void
}

export default function OwnerPortal({ onExit }: Props) {
  const [section, setSection] = useState<OwnerSection>('dashboard')

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: OWNER.surface }}>
      <OwnerSidebar active={section} setActive={setSection} onExit={onExit} />
      <main className="flex-1 min-w-0 p-5 lg:p-8 max-w-5xl">
        {section === 'dashboard' && <Dashboard navigate={setSection} />}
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
