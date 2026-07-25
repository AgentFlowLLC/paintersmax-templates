import type { Metadata } from 'next'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import ConsultationWizard from '@/components/wizard/ConsultationWizard'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: `Get a Free Estimate | ${siteConfig.company.name}`,
  description: `Start your free, no-pressure painting estimate with ${siteConfig.company.name} in under 3 minutes.`,
}

export default function EstimatePage() {
  return (
    <div>
      <Header />
      <ConsultationWizard />
      <Footer />
    </div>
  )
}
