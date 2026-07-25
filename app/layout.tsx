import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, Geist_Mono, Space_Grotesk, Fraunces } from 'next/font/google'
import './globals.css'
import { siteConfig } from '@/lib/site.config'
import FeedbackWidget from '@/components/shared/FeedbackWidget'

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
})

// Owner Portal uses its own display face — this is PaintersMax's own
// product UI, not Heritage's (or any painter-client's) storefront brand,
// so it deliberately does not reuse the Playfair/Heritage look.
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

// Foundation theme pack (Blueprint Section 8) — the new default public-site
// display face. Warm, characterful serif; replaces Playfair as the live
// storefront look. Playfair stays loaded above only so any old references
// don't break, and so a client could still be assigned the retired look.
const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  weight: ['500', '600', '700', '900'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const { company, cities } = siteConfig

export const metadata: Metadata = {
  title: `${company.name} | ${cities[0].name}, Texas`,
  description: `${company.tagline} — serving ${cities.map((c) => c.name).join(', ')} and surrounding East Texas communities since ${company.foundedYear}.`,
  generator: 'v0.app',
  keywords: ['painting', `${cities[0].name} Texas`, 'exterior painting', 'interior painting', 'East Texas', company.name],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1C3D5A', // Foundation theme primary (navy) — was Heritage forest green
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${fraunces.variable} bg-[#FAFAF7]`}
    >
      <body className="antialiased" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
        {children}
        <FeedbackWidget />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
