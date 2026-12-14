/**
 * Newest analysis linked from a marketplace fee hub (/fees/<slug>).
 *
 * An article is relevant when any of these hold:
 * - its slug is the marketplace slug, or starts with "<slug>-"
 * - the marketplace name or short name appears in the framing (SEO title,
 *   headline, dek, meta description, takeaway, or tags)
 * - the body links to that marketplace's fee pages (/fees/<slug>...)
 *
 * A name that shows up only in the body does not count. That keeps a passing
 * mention, such as another marketplace's fee piece naming Amazon twice, off
 * the "for Amazon sellers" list. Names match as whole words, case-insensitive,
 * using the same marketplacePattern as the rest of the fee/analysis links.
 *
 * Order is publish date, newest first (same-day ties keep catalog order), so a
 * newly merged article appears here with no hub edit. No matches yields [].
 */
import { latestAnalysis, parseInlineLinks, type AnalysisArticle } from '@/lib/analysis'
import { getMarketplace, type MarketplaceSlug } from '@/lib/marketplace-fees'
import { countMentions } from '@/lib/related-links'

/** Fee hubs link at most this many matching articles. */
export const FEE_HUB_LATEST_ANALYSIS_LIMIT = 5

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g
const stripLinks = (value: string) => value.replace(LINK_RE, '$1')

function framing(article: AnalysisArticle): string {
  return [article.seoTitle, article.headline, article.dek, article.metaDescription, article.takeaway, ...article.tags]
    .map(stripLinks)
    .join('\n')
}

function linksToFeeHub(article: AnalysisArticle, slug: MarketplaceSlug): boolean {
  const blobs = article.sections.flatMap(section => [
    section.title,
    ...section.paragraphs,
    ...(section.bullets ?? []),
    ...(section.table ? [section.table.caption, ...section.table.headings, ...section.table.rows.flat()] : []),
  ])
  return blobs.flatMap(parseInlineLinks).some(part => {
    const href = part.href ?? ''
    return href === `/fees/${slug}` || href.startsWith(`/fees/${slug}/`) || href.startsWith(`/fees/${slug}#`)
  })
}

export function feeHubAnalysisMatches(article: AnalysisArticle, slug: MarketplaceSlug): boolean {
  const marketplace = getMarketplace(slug)
  if (!marketplace) return false
  const prefixed = article.slug === slug || article.slug.startsWith(`${slug}-`)
  return prefixed || countMentions(framing(article), marketplace) > 0 || linksToFeeHub(article, slug)
}

export function feeHubLatestAnalysis(
  slug: MarketplaceSlug,
  articles?: readonly AnalysisArticle[],
): AnalysisArticle[] {
  const ordered = articles === undefined ? latestAnalysis() : latestAnalysis(articles.length, articles)
  return ordered.filter(article => feeHubAnalysisMatches(article, slug)).slice(0, FEE_HUB_LATEST_ANALYSIS_LIMIT)
}
