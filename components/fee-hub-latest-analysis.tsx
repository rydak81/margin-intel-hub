import Link from 'next/link'
import type { AnalysisArticle } from '@/lib/analysis'
import { feeHubLatestAnalysis } from '@/lib/fee-hub-latest-analysis'
import type { Marketplace } from '@/lib/marketplace-fees'

const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })

/**
 * Server-rendered "Latest analysis" links on /fees/[marketplace].
 * Pass `articles` in tests. The page omits it and uses the published catalog.
 * Renders nothing when no article covers the marketplace.
 */
export function FeeHubLatestAnalysis({
  marketplace,
  articles,
}: {
  marketplace: Pick<Marketplace, 'slug' | 'shortName'>
  articles?: readonly AnalysisArticle[]
}) {
  const picked = feeHubLatestAnalysis(marketplace.slug, articles)
  if (picked.length === 0) return null
  return (
    <section id="latest-analysis" aria-labelledby="latest-analysis-heading" className="mt-12">
      <h2 id="latest-analysis-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
        Latest analysis for {marketplace.shortName} sellers
      </h2>
      <ul className="mt-4 space-y-3">
        {picked.map(article => (
          <li key={article.slug}>
            <Link href={`/intelligence/analysis/${article.slug}`} className="font-medium text-sky-600 underline underline-offset-4 hover:text-sky-700 dark:text-sky-400">
              {article.headline}
            </Link>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Analysis · <time dateTime={article.publishedOn}>{fmtDate(article.publishedOn)}</time>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
