import { AMAZON_PEAK_PATH, AMAZON_PEAK_TITLE } from '@/lib/amazon-holiday-peak-2026'
import type { AnalysisArticle } from '@/lib/analysis/types'

const ANALYSIS_PREFIX = '/intelligence/analysis/'

/**
 * Published pages that are not analysis articles.
 * The title is that page's own published title, not copy written for this callout.
 */
const OTHER_PUBLISHED_TITLES: Record<string, string> = {
  [AMAZON_PEAK_PATH]: AMAZON_PEAK_TITLE,
}

export interface NewerCoverageLink {
  href: string
  title: string
}

/** Analysis slug or site path, normalized to a root-relative path with no trailing slash. */
export function newerCoveragePath(ref: string): string {
  const value = ref.trim()
  if (!value || value.includes('..') || value.includes('://') || value.includes('?') || value.includes('#') || value.includes(' ')) {
    throw new Error(`newerCoverage is not a site path: ${ref}`)
  }
  const href = (value.startsWith('/') ? value : `${ANALYSIS_PREFIX}${value}`).replace(/\/+$/, '')
  if (!href.startsWith('/') || href === ANALYSIS_PREFIX.slice(0, -1)) throw new Error(`newerCoverage is not a site path: ${ref}`)
  return href
}

export function publishedTitle(href: string, articles: readonly Pick<AnalysisArticle, 'slug' | 'headline'>[]): string | undefined {
  if (href.startsWith(ANALYSIS_PREFIX)) {
    const slug = href.slice(ANALYSIS_PREFIX.length)
    if (!slug || slug.includes('/')) return undefined
    return articles.find(article => article.slug === slug)?.headline
  }
  return OTHER_PUBLISHED_TITLES[href]
}

/** Links for the callout. Empty when the article lists none. Throws if a reference is not a published page. */
export function newerCoverageLinks(
  article: Pick<AnalysisArticle, 'slug' | 'newerCoverage'>,
  articles: readonly Pick<AnalysisArticle, 'slug' | 'headline'>[],
): NewerCoverageLink[] {
  const seen = new Set<string>()
  return (article.newerCoverage ?? []).map(ref => {
    const href = newerCoveragePath(ref)
    if (href === `${ANALYSIS_PREFIX}${article.slug}`) throw new Error(`newerCoverage cannot point at itself: ${article.slug}`)
    if (seen.has(href)) throw new Error(`newerCoverage lists ${href} more than once`)
    seen.add(href)
    const title = publishedTitle(href, articles)
    if (!title) throw new Error(`newerCoverage has no published page: ${ref}`)
    return { href, title }
  })
}
