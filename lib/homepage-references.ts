/**
 * Crawlable homepage links to fee hubs, comparisons, and the newest analysis.
 *
 * Analysis entries come from latestAnalysis (publish date, newest first), so a
 * newly merged article appears here without a homepage edit. There is no
 * /fees/compare index; the comparison links are the first canonical pairs from
 * getAllPairs. Sale-price pages stay out: they are noindex.
 */
import { latestAnalysis, type AnalysisArticle } from '@/lib/analysis'
import { getAllPairs } from '@/lib/fee-compare'
import { getMarketplace, type MarketplaceSlug } from '@/lib/marketplace-fees'

/** Hubs named on the homepage. Etsy stays on /fees; it is not in this list. */
export const HOMEPAGE_FEE_HUB_SLUGS = ['amazon', 'walmart', 'ebay', 'tiktok-shop'] as const satisfies readonly MarketplaceSlug[]

/** No /fees/compare index exists. Link this many canonical pair pages. */
export const HOMEPAGE_COMPARE_LINK_COUNT = 3

/** Newest analysis pages linked from the homepage reference section. */
export const HOMEPAGE_REFERENCE_ANALYSIS_COUNT = 6

export interface HomepageReferenceLink {
  href: string
  label: string
}

export interface HomepageAnalysisLink extends HomepageReferenceLink {
  /** ISO publish date, YYYY-MM-DD. */
  date: string
  dateLabel: string
}

export interface HomepageReferences {
  fees: HomepageReferenceLink[]
  reading: HomepageReferenceLink[]
  analysis: HomepageAnalysisLink[]
}

const SALE_PAGE = /\/sale\/|\/on-a-/

function formatAnalysisDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

function link(href: string, label: string): HomepageReferenceLink {
  if (SALE_PAGE.test(href)) throw new Error(`Homepage references refuse noindex sale pages: ${href}`)
  return { href, label }
}

/**
 * Fee hubs, the top canonical comparisons, the change log, guides, answers,
 * and the newest analysis articles. Pass `articles` in tests.
 */
export function homepageReferences(articles?: readonly AnalysisArticle[]): HomepageReferences {
  const fees = [
    ...HOMEPAGE_FEE_HUB_SLUGS.map(slug => {
      const marketplace = getMarketplace(slug)
      if (!marketplace) throw new Error(`Unknown fee hub: ${slug}`)
      return link(`/fees/${marketplace.slug}`, `${marketplace.name} fees by category`)
    }),
    ...getAllPairs().slice(0, HOMEPAGE_COMPARE_LINK_COUNT).map(pair =>
      link(`/fees/compare/${pair.slug}`, `${pair.a.shortName} vs ${pair.b.shortName} seller fees`),
    ),
    link('/fees/changelog', 'Marketplace fee change log'),
  ]

  const reading = [
    link('/guides', 'Ecommerce operator guides and free worksheets'),
    link('/answers', 'Questions sellers ask'),
  ]

  const picked = articles === undefined
    ? latestAnalysis(HOMEPAGE_REFERENCE_ANALYSIS_COUNT)
    : latestAnalysis(HOMEPAGE_REFERENCE_ANALYSIS_COUNT, articles)

  const analysis = picked.map(article => ({
    ...link(`/intelligence/analysis/${article.slug}`, article.headline),
    date: article.publishedOn,
    dateLabel: formatAnalysisDate(article.publishedOn),
  }))

  return { fees, reading, analysis }
}
