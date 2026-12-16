import Link from 'next/link'
import { newsFeeLinks, type MentionedMarketplace } from '@/lib/news-marketplaces'
import { relatedAnalysisForNews } from '@/lib/news-article-seo'

/**
 * Server-rendered fee-hub and analysis links for the marketplaces named in a
 * news article. Renders nothing when the article names none that have a fee
 * hub or a matching analysis piece.
 */
export function NewsFeesAndAnalysis({ mentions }: { mentions: readonly MentionedMarketplace[] }) {
  const feeLinks = newsFeeLinks(mentions)
  const analysis = relatedAnalysisForNews(mentions.map(marketplace => marketplace.tag))
  if (feeLinks.length === 0 && analysis.length === 0) return null
  const heading = feeLinks.length > 1
    ? 'Fees and analysis for these marketplaces'
    : 'Fees and analysis for this marketplace'
  return (
    <section id="fees-and-analysis" aria-labelledby="fees-and-analysis-heading" className="mt-8 rounded-xl border border-border bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
      <h2 id="fees-and-analysis-heading" className="text-2xl font-bold">{heading}</h2>
      <ul className="mt-4 space-y-3">
        {feeLinks.map(link => (
          <li key={link.href}>
            <Link href={link.href} className="text-lg font-semibold text-primary hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
        {analysis.map(article => (
          <li key={article.slug}>
            <Link href={`/intelligence/analysis/${article.slug}`} className="text-lg font-semibold text-primary hover:underline">
              {article.headline}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
