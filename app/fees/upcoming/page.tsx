import type { Metadata } from 'next'
import Link from 'next/link'
import { PremiumSiteHeader } from '@/components/premium-site-header'
import { PremiumSiteFooter } from '@/components/premium-site-footer'
import { BriefCta } from '@/components/brief-cta'
import { BRIEF_CTA_KEYS } from '@/lib/brief-cta'
import { JsonLd } from '@/components/json-ld'
import { ORGANIZATION_REF, SITE_URL } from '@/lib/site-jsonld'
import {
  UPCOMING_FEE_CHANGES,
  UPCOMING_FEES_AS_OF,
  UPCOMING_FEES_DESCRIPTION,
  UPCOMING_FEES_PATH,
  UPCOMING_FEES_TITLE,
  isoDateUTC,
  partitionUpcomingFees,
  upcomingFeeSource,
  type UpcomingFeeChange,
} from '@/lib/upcoming-fees'

const canonical = `${SITE_URL}${UPCOMING_FEES_PATH}`

// The upcoming and recently-took-effect split uses the generation date.
// Regenerate daily so a line moves after its effective date without a deploy.
export const revalidate = 86400

export const metadata: Metadata = {
  title: `${UPCOMING_FEES_TITLE} | MarketplaceBeta`,
  description: UPCOMING_FEES_DESCRIPTION,
  alternates: { canonical },
  openGraph: { title: UPCOMING_FEES_TITLE, description: UPCOMING_FEES_DESCRIPTION, url: canonical, type: 'website' },
  twitter: { card: 'summary_large_image', title: UPCOMING_FEES_TITLE, description: UPCOMING_FEES_DESCRIPTION },
}

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

function ChangeList({ entries }: { entries: UpcomingFeeChange[] }) {
  return (
    <ol className="mt-6 space-y-5">
      {entries.map(entry => {
        const source = upcomingFeeSource(entry)
        return (
          <li key={entry.id} id={entry.id} className="rounded-2xl border border-border bg-card p-6">
            <p className="text-sm font-semibold text-muted-foreground">
              <time dateTime={entry.effectiveDate}>{fmt(entry.effectiveDate)}</time>
              <span> · {entry.party}</span>
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-7">{entry.change}</h3>
            <p className="mt-3 text-sm">
              <Link href={source.href} className="font-medium text-primary underline underline-offset-4">{source.title}</Link>
            </p>
          </li>
        )
      })}
    </ol>
  )
}

export default function UpcomingFeesPage() {
  const builtOn = isoDateUTC()
  const { upcoming, recent } = partitionUpcomingFees(UPCOMING_FEE_CHANGES, builtOn)
  const listed = [...upcoming, ...recent]
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: UPCOMING_FEES_TITLE,
      description: UPCOMING_FEES_DESCRIPTION,
      url: canonical,
      dateModified: UPCOMING_FEES_AS_OF,
      publisher: ORGANIZATION_REF,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: listed.map((entry, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${entry.effectiveDate}: ${entry.party}. ${entry.change}`,
          url: `${SITE_URL}${entry.sourcePath}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Fees', item: `${SITE_URL}/fees` },
        { '@type': 'ListItem', position: 3, name: 'Upcoming fee and shipping changes', item: canonical },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={schema} />
      <PremiumSiteHeader active="fees" backHref="/fees" backLabel="Fees" />
      <main className="mx-auto site-width px-4 py-10 sm:px-6">
        <section className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-blue-700 dark:text-blue-300">Fee calendar</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">Upcoming marketplace fee and shipping changes</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Marketplace fee and shipping changes with a published effective date on or after December 1, 2026, including Amazon fee changes for January 2027. Each line is quoted or closely paraphrased from a MarketplaceBeta page and links to that page. Past edits to our fee tables stay on the <Link href="/fees/changelog" className="text-primary underline underline-offset-4">fee change log</Link>.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">As of <time dateTime={UPCOMING_FEES_AS_OF}>{fmt(UPCOMING_FEES_AS_OF)}</time>. A line whose date is already past on the day this page was generated is listed under Recently took effect.</p>
        </section>

        <section id="upcoming" aria-labelledby="upcoming-heading" className="mt-10">
          <h2 id="upcoming-heading" className="text-2xl font-bold">Upcoming</h2>
          <p className="mt-2 text-sm text-muted-foreground">Soonest first. Dates on or after <time dateTime={builtOn}>{fmt(builtOn)}</time>.</p>
          {upcoming.length > 0 ? <ChangeList entries={upcoming} /> : <p className="mt-4 text-muted-foreground">No listed change is still ahead of the generation date.</p>}
        </section>

        {recent.length > 0 && (
          <section id="recent" aria-labelledby="recent-heading" className="mt-12">
            <h2 id="recent-heading" className="text-2xl font-bold">Recently took effect</h2>
            <p className="mt-2 text-sm text-muted-foreground">These effective dates are before <time dateTime={builtOn}>{fmt(builtOn)}</time>. Newest first.</p>
            <ChangeList entries={recent} />
          </section>
        )}

        <section id="fee-tables" aria-labelledby="fee-tables-heading" className="mt-12">
          <h2 id="fee-tables-heading" className="text-2xl font-bold">Fee tables by marketplace</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/fees/amazon" className="font-medium text-primary underline underline-offset-4">Amazon</Link></li>
            <li><Link href="/fees/walmart" className="font-medium text-primary underline underline-offset-4">Walmart</Link></li>
            <li><Link href="/fees/ebay" className="font-medium text-primary underline underline-offset-4">eBay</Link></li>
            <li><Link href="/fees/etsy" className="font-medium text-primary underline underline-offset-4">Etsy</Link></li>
            <li><Link href="/fees/tiktok-shop" className="font-medium text-primary underline underline-offset-4">TikTok Shop</Link></li>
          </ul>
        </section>

        <section id="related" aria-labelledby="related-heading" className="mt-12">
          <h2 id="related-heading" className="text-2xl font-bold">Related</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/fees/changelog" className="font-medium text-primary underline underline-offset-4">Fee change log</Link></li>
            <li><Link href="/fees" className="font-medium text-primary underline underline-offset-4">Marketplace fees by category</Link></li>
            <li><Link href="/answers/amazon-fba-fees-2027" className="font-medium text-primary underline underline-offset-4">What changes in Amazon FBA fees in 2027?</Link></li>
          </ul>
        </section>

        <BriefCta source={BRIEF_CTA_KEYS.feeUpcoming} heading="Get the next fee or shipping change in the Daily Brief" body="The free Daily Marketplace Brief flags fee and shipping changes across Amazon, Walmart, TikTok Shop, eBay, Etsy, and the parcel carriers, with the effective date and the source page." />
      </main>
      <PremiumSiteFooter />
    </div>
  )
}
