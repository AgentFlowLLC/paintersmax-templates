'use client'

import { useRouter } from 'next/navigation'
import HomePage from '@/components/HomePage'
import AIChatOverlay from '@/components/chat/AIChatOverlay'

export default function Home() {
  const router = useRouter()

  return (
    <>
      <HomePage
        onGetEstimate={() => router.push('/estimate')}
        onOwnerLogin={() => router.push('/dashboard')}
        onSignIn={() => router.push('/portal')}
      />
      <AIChatOverlay view="storefront" onStartWizard={() => router.push('/estimate')} />
    </>
  )
}
