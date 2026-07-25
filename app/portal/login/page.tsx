import type { Metadata } from 'next'
import PortalLoginForm from './PortalLoginForm'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: `Log In | ${siteConfig.company.name} Customer Portal`,
  description: `Log in to track your ${siteConfig.company.name} project, message your crew, and preview colors.`,
}

export default function PortalLoginPage() {
  return <PortalLoginForm />
}
