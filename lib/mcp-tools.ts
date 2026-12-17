/**
 * The MarketplaceBeta MCP server's tool layer.
 *
 * Every public read follows the rule in docs/data-access.md: a known key in,
 * a fixed projection out, with hard caps — an API, not a copy of the
 * database. The transport (app/api/[transport]/route.ts) only wires these
 * functions to tool names; all shaping and capping happens here so it is
 * testable without a server.
 *
 * Nothing here writes, and nothing here exposes a field the public site does
 * not already render: forecast probabilities are internal-only and are not
 * present in any source these functions read.
 */
import {
  MARKETPLACES,
  getMarketplace,
  getCategory,
  computeFeeBreakdown,
  rateLabel,
  type Marketplace,
} from '@/lib/marketplace-fees'
import { loadForecasts, scoreForecasts, FORECAST_EDITION } from '@/lib/forecasts'
import { ANALYSIS_ARTICLES, getAnalysis } from '@/lib/analysis'
import { computePressureIndex, loadPressureArticles } from '@/lib/pressure-index'
import { loadLatestAnalystRun } from '@/lib/analyst'

/** News search: bounded result set with fixed fields. */
export const NEWS_SEARCH_MAX = 10
/** Analysis article body cap, in characters, after flattening to text. */
export const ANALYSIS_BODY_MAX = 8000

export function listMarketplaces() {
  return MARKETPLACES.map((m) => ({
    slug: m.slug,
    name: m.name,
    categories: m.categories.length,
    feesVerified: m.lastVerified,
  }))
}

export function getFeeSchedule(marketplaceSlug: string, categorySlug?: string) {
  const marketplace = getMarketplace(marketplaceSlug)
  if (!marketplace) {
    return { error: `Unknown marketplace '${marketplaceSlug}'. Known: ${MARKETPLACES.map((m) => m.slug).join(', ')}.` }
  }
  const categories = categorySlug
    ? marketplace.categories.filter((c) => c.slug === categorySlug)
    : marketplace.categories
  if (categorySlug && categories.length === 0) {
    return { error: `Unknown category '${categorySlug}' on ${marketplace.name}.` }
  }
  return {
    marketplace: marketplace.slug,
    name: marketplace.name,
    feesVerified: marketplace.lastVerified,
    categories: categories.map((c) => ({
      slug: c.slug,
      label: c.label,
      rate: rateLabel(c),
      ...(c.tiers?.length
        ? { tierMode: c.tierMode ?? 'whole', tiers: c.tiers.map((t) => ({ upTo: t.upTo ?? null, pct: t.pct })) }
        : {}),
      ...(c.minFee ? { minFee: c.minFee } : {}),
      ...(c.note ? { note: c.note } : {}),
    })),
  }
}

export function estimateFees(input: {
  marketplace: string
  category: string
  salePrice: number
  unitCost?: number
  shippingCost?: number
  buyerShipping?: number
}) {
  const marketplace = getMarketplace(input.marketplace)
  const category = marketplace && getCategory(input.marketplace, input.category)
  if (!marketplace || !category) {
    return { error: `Unknown marketplace/category '${input.marketplace}/${input.category}'. List them with get_fee_schedule.` }
  }
  if (!Number.isFinite(input.salePrice) || input.salePrice <= 0 || input.salePrice > 100000) {
    return { error: 'salePrice must be a positive number up to 100000.' }
  }
  const breakdown = computeFeeBreakdown({
    salePrice: input.salePrice,
    unitCost: input.unitCost ?? 0,
    shippingCost: input.shippingCost,
    buyerShipping: input.buyerShipping,
    marketplace,
    category,
  })
  return {
    marketplace: marketplace.slug,
    category: category.slug,
    feesVerified: marketplace.lastVerified,
    ...breakdown,
  }
}

export async function getForecastLedger() {
  const forecasts = await loadForecasts()
  return {
    edition: FORECAST_EDITION.label,
    loggedOn: FORECAST_EDITION.loggedOn,
    grading: 'hit | partial | miss | unresolvable — only a fully correct call is a hit; probabilities are internal and never published',
    score: scoreForecasts(forecasts),
    forecasts: forecasts.map((f) => ({
      id: f.id,
      horizon: f.horizon,
      statement: f.statement,
      indicators: f.indicators,
      resolveBy: f.resolveBy,
      resolveByBasis: f.resolveByBasis,
      status: f.status,
      ...(f.resolvedOn ? { resolvedOn: f.resolvedOn, resolutionNote: f.resolutionNote } : {}),
      ...(f.indicatorSignal
        ? { indicatorSignal: f.indicatorSignal, indicatorNote: f.indicatorNote, indicatorsCheckedAt: f.indicatorsCheckedAt }
        : {}),
    })),
  }
}

/**
 * Computing the pressure index walks the whole relevant archive (up to 50
 * sequential pages), so the projection is cached per instance with a bounded
 * TTL — the page itself revalidates daily, and MCP calls should not multiply
 * that workload. Serverless instances each hold their own copy, which only
 * bounds staleness, never correctness.
 */
export const PRESSURE_CACHE_TTL_MS = 15 * 60 * 1000
type PressureProjection = {
  status: string
  asOf: string
  weeksOfHistory: number
  articlesCounted: number
  rows: unknown[]
}
let pressureCache: { at: number; value: PressureProjection } | null = null

export async function getPressureIndex(opts: { now?: number; load?: typeof loadPressureArticles } = {}): Promise<PressureProjection> {
  const now = opts.now ?? Date.now()
  if (pressureCache && now - pressureCache.at < PRESSURE_CACHE_TTL_MS && now >= pressureCache.at) {
    return pressureCache.value
  }
  const result = computePressureIndex(await (opts.load ?? loadPressureArticles)())
  // The page's own projection: ranked rows with their public fields only.
  const value: PressureProjection = {
    status: result.status,
    asOf: result.asOf,
    weeksOfHistory: result.weeksOfHistory,
    articlesCounted: result.articlesCounted,
    rows: result.rows,
  }
  pressureCache = { at: now, value }
  return value
}

export function getAnalysisIndex() {
  return ANALYSIS_ARTICLES.slice(0, 50).map((a) => ({
    slug: a.slug,
    headline: a.headline,
    publishedOn: a.publishedOn,
    dek: a.dek,
    takeaway: a.takeaway,
    ...(a.forecastIds.length ? { forecastIds: a.forecastIds } : {}),
  }))
}

export function getAnalysisArticle(slug: string) {
  const article = getAnalysis(slug)
  if (!article) return { error: `No analysis article with slug '${slug}'. List slugs with get_analysis_index.` }
  const body = article.sections
    .map((s) => {
      const parts = [`## ${s.title}`, ...s.paragraphs]
      if (s.bullets?.length) parts.push(s.bullets.map((b) => `- ${b}`).join('\n'))
      if (s.table) {
        parts.push(
          [s.table.caption, s.table.headings.join(' | '), ...s.table.rows.map((r) => r.join(' | '))].join('\n'),
        )
      }
      return parts.join('\n\n')
    })
    .join('\n\n')
    .slice(0, ANALYSIS_BODY_MAX)
  return {
    slug: article.slug,
    headline: article.headline,
    dek: article.dek,
    publishedOn: article.publishedOn,
    updatedOn: article.updatedOn,
    takeaway: article.takeaway,
    body,
    sources: article.sources.map((s) => ({ label: s.label, href: s.href })),
    url: `https://marketplacebeta.com/intelligence/analysis/${article.slug}`,
  }
}

export async function getAnalystLog() {
  const run = await loadLatestAnalystRun()
  if (!run) return { error: 'The analyst log is not available right now.' }
  return run
}

/** Minimal query surface the archive search needs; injected so tests need no network. */
export interface NewsDb {
  from(table: 'articles'): {
    select(columns: string): {
      eq(col: string, v: unknown): {
        ilike(col: string, pattern: string): {
          order(col: string, opts: { ascending: boolean }): {
            limit(n: number): PromiseLike<{ data: Record<string, unknown>[] | null; error: { message: string } | null }>
          }
        }
      }
    }
  }
}

/**
 * Bounded archive search: fixed fields, relevance-filtered, capped at
 * NEWS_SEARCH_MAX rows, title-match only. No pagination and no
 * caller-settable projection, so the archive cannot be walked out through
 * this tool.
 */
export async function searchNews(db: NewsDb, query: string, limit = NEWS_SEARCH_MAX) {
  const q = query.trim().slice(0, 120)
  if (q.length < 2) return { error: 'Give a search term of at least 2 characters.' }
  const cap = Math.max(1, Math.min(NEWS_SEARCH_MAX, Math.floor(limit)))
  // Escape ILIKE wildcards so a caller cannot widen the match pattern.
  const escaped = q.replace(/[\\%_]/g, (c) => `\\${c}`)
  const { data, error } = await db
    .from('articles')
    .select('title, source_name, published_at, category, ai_summary, summary')
    .eq('relevant', true)
    .ilike('title', `%${escaped}%`)
    .order('published_at', { ascending: false })
    .limit(cap)
  if (error) return { error: `Archive search failed: ${error.message}` }
  return {
    query: q,
    matches: (data ?? []).map((row) => ({
      title: String(row.title ?? ''),
      source: String(row.source_name ?? ''),
      publishedAt: String(row.published_at ?? ''),
      category: String(row.category ?? ''),
      summary: String(row.ai_summary || row.summary || '').slice(0, 500),
    })),
  }
}
