import type { Metadata } from 'next'
import PortalSignupForm from './PortalSignupForm'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: `Create Your Account | ${siteConfig.company.name} Customer Portal`,
  description: `Sign up to track your ${siteConfig.company.name} project, message your crew, and preview colors.`,
}

export default function PortalSignupPage() {
  return <PortalSignupForm />
}
