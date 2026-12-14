import { AI_PLAYBOOKS } from '@/lib/ai-playbooks'
import { GUIDE_UPDATED, OPERATOR_GUIDES } from '@/lib/operator-guides'
import { isOperatorRelevant } from '@/lib/operator-editorial-policy'
import type { MetadataRoute } from 'next'
import { createAdminClient } from '@/lib/supabase/admin'
import { MARKETPLACES, getAllFeeRoutes } from '@/lib/marketplace-fees'
import { getAllPairs } from '@/lib/fee-compare'
import { CHECKED_ON as AMAZON_PEAK_CHECKED, AMAZON_PEAK_PATH } from '@/lib/amazon-holiday-peak-2026'
import { FEE_CHANGELOG } from '@/lib/fee-changelog'
import { UPCOMING_FEES_AS_OF, UPCOMING_FEES_PATH } from '@/lib/upcoming-fees'
import { FEE_BY_PRICE_PATH } from '@/lib/fee-by-price'
import { CHECKED_ON as TIKTOK_FEE_CHANGE_CHECKED, TIKTOK_FEE_CHANGE_PATH } from '@/lib/tiktok-fee-change-2026'
import { ANALYSIS_ARTICLES } from '@/lib/analysis'
import { INDEXABLE_NEWS_SOURCE_TYPES, INDEXABLE_SALE_PAGES, dedupeByTitle, isSelfCanonicalFeeCategory } from '@/lib/seo-indexing'
import { salePath } from '@/lib/sale-fee-pages'
import { HOLIDAY_HUB_PATH, holidayHubUpdatedOn } from '@/lib/holiday-hub'
import { ANSWER_PAGES, ANSWERS_PATH, answerPath, answerUpdatedOn, answersIndexUpdatedOn } from '@/lib/answers'
import { contentDate, feeCategoryLastChanged, feeCompareLastChanged, feeHubLastChanged, feeMarketplaceLastChanged } from '@/lib/sitemap-lastmod'

export const revalidate = 300

// Last substantive update to the tools / partner / community sections.
const SITE_SECTIONS_UPDATED = '2026-10-16'

// /pricing launched 2026-10-21 (#97).
const PRICING_UPDATED = '2026-10-21'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://marketplacebeta.com'

/** Later of the recorded content-file dates, or the stable fallback when git history is missing. */
const pageDate = (files: string | readonly string[], fallback: string) => new Date(contentDate(files, fallback))

const staticRoutes: MetadataRoute.Sitemap = [
  {
    url: siteUrl,
    lastModified: pageDate('app/page.tsx', SITE_SECTIONS_UPDATED),
    changeFrequency: 'daily',
    priority: 1,
  },
  {
    url: `${siteUrl}/articles`,
    lastModified: pageDate('app/articles/page.tsx', SITE_SECTIONS_UPDATED),
    changeFrequency: 'daily',
    priority: 0.9,
  },
  {
    url: `${siteUrl}/news`,
    lastModified: pageDate('app/news/page.tsx', SITE_SECTIONS_UPDATED),
    changeFrequency: 'daily',
    priority: 0.9,
  },
  {
    url: `${siteUrl}/newsletter`,
    lastModified: pageDate('app/newsletter/page.tsx', SITE_SECTIONS_UPDATED),
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    url: `${siteUrl}/tools`,
    lastModified: pageDate('app/tools/page.tsx', SITE_SECTIONS_UPDATED),
    changeFrequency: 'weekly',
    priority: 0.8,
  },
  ...([
    ['tools/repricer', 'app/tools/repricer/page.tsx'],
    ['tools/repricer/history', 'app/tools/repricer/history/page.tsx'],
    ['tools/repricer/sourcing', 'app/tools/repricer/sourcing/page.tsx'],
  ] as const).map(([path, file]) => ({
    url: `${siteUrl}/${path}`,
    lastModified: pageDate(file, SITE_SECTIONS_UPDATED),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  })),
  {
    url: `${siteUrl}/pricing`,
    lastModified: pageDate('app/pricing/page.tsx', PRICING_UPDATED),
    changeFrequency: 'weekly',
    priority: 0.8,
  },
  // /partners, /solutions and /community redirect (next.config.mjs), so only
  // their destinations belong in the sitemap.
  ...['sponsor'].map(path => ({
    url: `${siteUrl}/${path}`,
    lastModified: pageDate('app/sponsor/page.tsx', SITE_SECTIONS_UPDATED),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  })),
  {
    url: `${siteUrl}/intelligence/forecasts`,
    lastModified: pageDate(['app/intelligence/forecasts/page.tsx', 'lib/forecasts.ts'], SITE_SECTIONS_UPDATED),
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    url: `${siteUrl}/intelligence/pressure-index`,
    lastModified: pageDate('app/intelligence/pressure-index/page.tsx', SITE_SECTIONS_UPDATED),
    changeFrequency: 'daily',
    priority: 0.9,
  },
  {
    url: `${siteUrl}/intelligence/analysis`,
    lastModified: new Date(ANALYSIS_ARTICLES.reduce((d, a) => (a.updatedOn > d ? a.updatedOn : d), '2026-01-01')),
    changeFrequency: 'daily',
    priority: 0.8,
  },
  ...ANALYSIS_ARTICLES.map(a => ({
    url: `${siteUrl}/intelligence/analysis/${a.slug}`,
    lastModified: new Date(a.updatedOn),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  })),
  {
    url: `${siteUrl}/fees/changelog`,
    lastModified: new Date(FEE_CHANGELOG.reduce((d, e) => (e.date > d ? e.date : d), '2026-01-01')),
    changeFrequency: 'weekly',
    priority: 0.7,
  },
  {
    url: `${siteUrl}${UPCOMING_FEES_PATH}`,
    lastModified: new Date(UPCOMING_FEES_AS_OF),
    changeFrequency: 'weekly',
    priority: 0.7,
  },
  {
    url: `${siteUrl}/events`,
    lastModified: pageDate(['app/events/page.tsx', 'lib/events.ts'], SITE_SECTIONS_UPDATED),
    changeFrequency: 'weekly',
    priority: 0.6,
  },
]

type SitemapArticleRow = {
  id: string
  title: string
  category: string
  summary: string | null
  ai_summary: string | null
  published_at: string | null
  source_type: string | null
}

async function getArticleRoutes(): Promise<MetadataRoute.Sitemap> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    return []
  }

  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('articles')
      .select('id, title, category, summary, ai_summary, published_at, source_type')
      // Only first-party posts; ingested briefings are noindex (lib/seo-indexing.ts).
      .in('source_type', [...INDEXABLE_NEWS_SOURCE_TYPES])
      .eq('relevant', true)
      .gte('relevance_score', 40)
      .order('published_at', { ascending: false })
      .limit(1000)

    if (error) {
      console.warn('[sitemap] Failed to load article URLs:', error.message)
      return []
    }

    return dedupeByTitle((data ?? []) as SitemapArticleRow[]).filter(article => isOperatorRelevant({ ...article, summary: article.summary || "", aiSummary: article.ai_summary || "" })).map((article) => ({
      url: `${siteUrl}/news/${article.id}`,
      ...(article.published_at && Number.isFinite(Date.parse(article.published_at)) ? { lastModified: new Date(article.published_at) } : {}),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))
  } catch (error) {
    console.warn('[sitemap] Unexpected error building sitemap:', error)
    return []
  }
}

/**
 * Fee pages are statically generated from a local dataset, so they can be
 * enumerated synchronously — no database round-trip needed.
 */
function getFeeRoutes(): MetadataRoute.Sitemap {
  const hub: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/fees`,
      lastModified: new Date(feeHubLastChanged()),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...MARKETPLACES.map((marketplace) => ({
      url: `${siteUrl}/fees/${marketplace.slug}`,
      lastModified: new Date(feeMarketplaceLastChanged(marketplace.slug)),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]

  // TikTok Shop and Etsy category pages canonicalise to their marketplace page
  // (lib/seo-indexing.ts), so only self-canonical category pages are listed.
  const categories: MetadataRoute.Sitemap = getAllFeeRoutes().filter((route) => isSelfCanonicalFeeCategory(route.marketplace)).map((route) => ({
    url: `${siteUrl}/fees/${route.marketplace}/${route.category}`,
    lastModified: new Date(feeCategoryLastChanged(route.marketplace, route.category)),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  // Amazon holiday peak explainer sits with the hub so it inherits fee-hub priority.
  hub.push({ url: `${siteUrl}${AMAZON_PEAK_PATH}`, lastModified: new Date(AMAZON_PEAK_CHECKED), changeFrequency: 'weekly', priority: 0.8 })

  const comparisons: MetadataRoute.Sitemap = getAllPairs().map((pair) => ({
    url: `${siteUrl}/fees/compare/${pair.slug}`,
    lastModified: new Date(feeCompareLastChanged(pair.a.slug, pair.b.slug)),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  // The "$N sale" pages are noindex (lib/seo-indexing.ts), so they are not
  // listed, except the allowlisted indexable ones.
  const salePages: MetadataRoute.Sitemap = INDEXABLE_SALE_PAGES
    .map(p => ({ page: p, marketplace: MARKETPLACES.find(m => m.slug === p.marketplace) }))
    .filter(x => x.marketplace)
    .map(({ page }) => ({
      url: `${siteUrl}${salePath(page.marketplace, page.price)}`,
      lastModified: new Date(feeMarketplaceLastChanged(page.marketplace)),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

  const explainers: MetadataRoute.Sitemap = [
    { url: `${siteUrl}${TIKTOK_FEE_CHANGE_PATH}`, lastModified: new Date(TIKTOK_FEE_CHANGE_CHECKED), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}${FEE_BY_PRICE_PATH}`, lastModified: new Date(feeHubLastChanged()), changeFrequency: 'weekly', priority: 0.8 },
  ]

  return [...hub, ...explainers, ...comparisons, ...salePages, ...categories]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articleRoutes = await getArticleRoutes()

  return [...staticRoutes,
    { url: `${siteUrl}/ai`, lastModified: new Date(AI_PLAYBOOKS.reduce((d, p) => (p.updatedOn > d ? p.updatedOn : d), '2026-01-01')), changeFrequency: 'weekly', priority: 0.8 },
    ...AI_PLAYBOOKS.map(p => ({ url: `${siteUrl}/ai/${p.slug}`, lastModified: new Date(p.updatedOn), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${siteUrl}${HOLIDAY_HUB_PATH}`, lastModified: new Date(holidayHubUpdatedOn()), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/intelligence`, lastModified: pageDate('app/intelligence/page.tsx', SITE_SECTIONS_UPDATED), changeFrequency: 'daily', priority: 0.9 },
    { url: `${siteUrl}/intelligence/dossier`, lastModified: pageDate('app/intelligence/dossier/page.tsx', SITE_SECTIONS_UPDATED), changeFrequency: 'monthly', priority: 0.8 },
    ...['guides', ...OPERATOR_GUIDES.map(guide => `guides/${guide.slug}`)].map(path => ({ url: `${siteUrl}/${path}`, lastModified: pageDate(['lib/operator-guides.ts', path === 'guides' ? 'app/guides/page.tsx' : 'app/guides/[slug]/page.tsx'], GUIDE_UPDATED), changeFrequency: 'monthly' as const, priority: path.startsWith('guides') ? 0.8 : 0.5 })),
    { url: `${siteUrl}/about`, lastModified: pageDate('app/about/page.tsx', SITE_SECTIONS_UPDATED), changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${siteUrl}/editorial-policy`, lastModified: pageDate('app/editorial-policy/page.tsx', SITE_SECTIONS_UPDATED), changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${siteUrl}${ANSWERS_PATH}`, lastModified: new Date(answersIndexUpdatedOn()), changeFrequency: 'weekly', priority: 0.8 },
    ...ANSWER_PAGES.map(page => ({
      url: `${siteUrl}${answerPath(page.slug)}`,
      lastModified: new Date(answerUpdatedOn(page)),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...getFeeRoutes(), ...articleRoutes]
}
