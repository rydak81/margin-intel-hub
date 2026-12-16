import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { SiteAnalytics } from '@/components/site-analytics'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { ThemeProvider } from '@/components/theme-provider'
import { JsonLd } from '@/components/json-ld'
import { organizationJsonLd } from '@/lib/site-jsonld'
import './globals.css'

const geist = localFont({
  src: './fonts/geist-latin.woff2',
  variable: '--font-geist',
  display: 'swap',
  weight: '100 900',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://marketplacebeta.com'
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION
const gaId = process.env.NEXT_PUBLIC_GA_ID

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f172a',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Ecommerce Marketplace Intelligence & Forecasts',
  description: 'Marketplace intelligence that keeps score: an AI-classified archive of marketplace news, public forecasts graded as they resolve, and evidence-labeled research.',
  keywords: ['ecommerce marketplace intelligence', 'ecommerce forecasts', 'marketplace forecasts', 'marketplace research', 'marketplace seller fees', 'Amazon referral fees', 'Walmart seller fees', 'TikTok Shop fees', 'eBay fees', 'Etsy fees', 'e-commerce', 'Amazon FBA', 'marketplace sellers', 'e-commerce news', 'seller tools', 'Amazon news'],
  authors: [{ name: 'MarketplaceBeta' }],
  verification: googleSiteVerification ? {
    google: googleSiteVerification,
  } : undefined,
  openGraph: {
    title: 'MarketplaceBeta | Marketplace intelligence that keeps score',
    description: 'An AI-classified marketplace news archive, public forecasts graded as they resolve, and evidence labels on every claim.',
    type: 'website',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MarketplaceBeta',
    description: 'Marketplace intelligence that keeps score',
  },
  icons: {
    icon: [
      { url: '/icon.svg?v=20261009', type: 'image/svg+xml', sizes: 'any' },
      { url: '/icon-light-32x32.png?v=20261009', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png?v=20261009', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico?v=20261009',
    apple: [{ url: '/apple-icon.png?v=20261009', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      {/* Written as a plain <link>, not metadata.alternates: pages that set their own canonical would replace a metadata-level feed link. */}
      <head>
        <link rel="alternate" type="application/rss+xml" title="MarketplaceBeta: analysis and fee changes" href="/feed.xml" />
        {/* Impact (impact.com) site verification for the affiliate program. Impact's
            checker looks for its non-standard `value` attribute, so the tag is
            rendered verbatim instead of via metadata.other, which emits `content`. */}
        <meta name="impact-site-verification" {...{ value: 'a5ef816f-f15c-4f7f-b895-f689d328c182' }} />
      </head>
      <body className="font-sans antialiased text-base">
        {/* The one Organization entity; Articles and Datasets reference it by @id. */}
        <JsonLd data={organizationJsonLd()} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <SiteAnalytics />
          <SpeedInsights />
        </ThemeProvider>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  )
}
