/**
 * Head tags and NewsArticle JSON-LD for /news/[id].
 *
 * Titles, descriptions and dates come only from the article row. There is no
 * author column on `articles`, so these helpers never emit an author.
 * dateModified is the row's updated_at, never a copy of published_at.
 */
import type { Metadata } from 'next'
import type { AnalysisArticle } from '@/lib/analysis'
import { datedSummary } from '@/lib/news-freshness'
import { relatedAnalysisForMarketplace } from '@/lib/related-links'
import type { MarketplaceSlug } from '@/lib/marketplace-fees'
import { capMetaDescription } from '@/lib/document-title'
import { splitSourceSuffix, withheldSummaryDescription } from '@/lib/seo-indexing'
import { ORGANIZATION_ID } from '@/lib/site-jsonld'

/** Cap for the end-of-article analysis links. */
export const NEWS_ANALYSIS_LIMIT = 3

const PLATFORM_SLUGS: Record<string, MarketplaceSlug> = {
  amazon: 'amazon',
  walmart: 'walmart',
  ebay: 'ebay',
  etsy: 'etsy',
  tiktok: 'tiktok-shop',
  tiktok_shop: 'tiktok-shop',
}

export type NewsArticleSeoInput = {
  id: string
  title: string
  summary?: string | null
  aiSummary?: string | null
  sourceName?: string | null
  sourceUrl?: string | null
  publishedAt?: string | null
  updatedAt?: string | null
}

/** ISO-8601 timestamp, or undefined when the row has no parseable value. */
export function validIsoTimestamp(value: string | null | undefined): string | undefined {
  if (typeof value !== 'string' || value.trim() === '') return undefined
  const parsed = Date.parse(value)
  if (!Number.isFinite(parsed)) return undefined
  return new Date(parsed).toISOString()
}

function truncateDescription(description: string): string {
  return capMetaDescription(description)
}

/** Document title (without the site suffix) and the meta description. */
export function newsArticleCopy(article: NewsArticleSeoInput): { headline: string; description: string } {
  const { headline, publisher } = splitSourceSuffix(article.title, article.sourceName)
  const source = publisher ?? article.sourceName
  const raw = (article.aiSummary || article.summary || '').trim()
  const description = raw
    ? (() => {
        const dated = datedSummary(raw, article.publishedAt ?? '')
        return dated === raw ? dated : withheldSummaryDescription(headline, source, article.publishedAt)
      })()
    : withheldSummaryDescription(headline, source, article.publishedAt)
  return { headline, description: truncateDescription(description) }
}

export function newsArticleMetadataFields(
  article: NewsArticleSeoInput & { imageUrl: string; siteUrl: string },
): Pick<Metadata, 'title' | 'description' | 'authors' | 'alternates' | 'openGraph' | 'twitter'> {
  const { headline, description } = newsArticleCopy(article)
  const articleUrl = `${article.siteUrl}/news/${article.id}`
  const publishedTime = validIsoTimestamp(article.publishedAt)
  const modifiedTime = validIsoTimestamp(article.updatedAt)
  return {
    title: `${headline} | MarketplaceBeta`,
    description,
    // The articles table has no author. Null clears the root layout's site-wide author.
    authors: null,
    alternates: { canonical: articleUrl },
    openGraph: {
      title: article.title,
      description,
      url: articleUrl,
      siteName: 'MarketplaceBeta',
      type: 'article',
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [{ url: article.imageUrl, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description,
      images: [article.imageUrl],
    },
  }
}

export type NewsArticleJsonLd = {
  '@context': 'https://schema.org'
  '@type': 'NewsArticle'
  headline: string
  description: string
  datePublished?: string
  dateModified?: string
  image?: string[]
  mainEntityOfPage: string
  publisher: {
    '@type': 'Organization'
    '@id': string
    name: 'MarketplaceBeta'
    url: string
  }
  isBasedOn?: {
    '@type': 'CreativeWork'
    url: string
    publisher?: { '@type': 'Organization'; name: string }
  }
}

export function newsArticleJsonLd(article: NewsArticleSeoInput & { image?: string | null }, siteUrl: string): NewsArticleJsonLd {
  const { headline, description } = newsArticleCopy(article)
  const datePublished = validIsoTimestamp(article.publishedAt)
  const dateModified = validIsoTimestamp(article.updatedAt)
  const sourceName = article.sourceName?.trim()
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline,
    description,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(article.image ? { image: [article.image] } : {}),
    mainEntityOfPage: `${siteUrl}/news/${article.id}`,
    publisher: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'MarketplaceBeta',
      url: siteUrl,
    },
    ...(article.sourceUrl
      ? {
          isBasedOn: {
            '@type': 'CreativeWork',
            url: article.sourceUrl,
            ...(sourceName ? { publisher: { '@type': 'Organization' as const, name: sourceName } } : {}),
          },
        }
      : {}),
  }
}

function platformSlug(platform: string): MarketplaceSlug | undefined {
  const key = platform.trim().toLowerCase().replace(/[\s-]+/g, '_')
  return PLATFORM_SLUGS[key]
}

/** Marketplace slugs an article's platform tags map to, in tag order, deduped. */
export function newsMarketplaceSlugs(platforms: readonly string[] | null | undefined): MarketplaceSlug[] {
  const slugs: MarketplaceSlug[] = []
  for (const platform of platforms ?? []) {
    const slug = platformSlug(platform)
    if (slug && !slugs.includes(slug)) slugs.push(slug)
  }
  return slugs
}

export type NewsDisplayPlatformInput = {
  title?: string | null
  summary?: string | null
  aiSummary?: string | null
  fullContent?: string | null
  /** Stored `articles.platforms`. Read only. Never written back. */
  platforms?: readonly string[] | null
}

/**
 * Marketplaces the article itself names, in first-mention order.
 *
 * RSS ingest stores the feed's platform list (`source.platform`), and the
 * article page used to render that list. These detectors replace it for
 * display. A stored value is kept only when it is a neutral label (`general`,
 * `multi_platform`) and the text names no marketplace.
 */
const TEXT_MARKETPLACES: ReadonlyArray<{ id: string; pattern: RegExp }> = [
  { id: 'amazon', pattern: /\b(?:amazon|seller central|fba|fbm|asin)\b/i },
  { id: 'walmart', pattern: /\b(?:walmart|wfs)\b/i },
  { id: 'tiktok', pattern: /\btiktok\s*shop\b|\btiktok\s+sellers?\b|\btiktokshop\b/i },
  { id: 'shopify', pattern: /\bshopify\b/i },
  { id: 'ebay', pattern: /\bebay\b/i },
  { id: 'etsy', pattern: /\betsy\b/i },
  { id: 'temu', pattern: /\btemu\b/i },
  { id: 'shein', pattern: /\bshein\b/i },
  { id: 'alibaba', pattern: /\balibaba\b/i },
  { id: 'aliexpress', pattern: /\baliexpress\b/i },
]

/** "Target Plus" counts. "target audience" and "Target the buyer" do not. */
const TARGET_PATTERN = /\btarget\s*\+|\btarget\s+plus\b|\btarget\s+marketplace\b|\btarget\s+circle\b|\btarget\.com\b|(?<![A-Za-z])Target\b(?!\s+(?:audience|audiences|market|markets|date|dates|price|prices|demographic|demographics|segment|segments|group|groups|customer|customers|shopper|shoppers|the|a|an|this|that)\b)/

function firstMatchIndex(text: string, pattern: RegExp): number {
  const match = new RegExp(pattern.source, pattern.flags).exec(text)
  return match ? match.index : -1
}

function articleSearchText(article: NewsDisplayPlatformInput): string {
  return [article.title, article.summary, article.aiSummary, article.fullContent]
    .filter((part): part is string => typeof part === 'string' && part.trim() !== '')
    .join('\n')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\bamazon web services\b/gi, ' ')
    .replace(/\bamazon rainforest\b/gi, ' ')
}

function neutralPlatformKey(value: string): string {
  return value.trim().toLowerCase().replace(/[\s-]+/g, '_')
}

function isNeutralPlatform(value: string): boolean {
  const key = neutralPlatformKey(value)
  return key === 'general' || key === 'multi_platform'
}

/** Stored general / multi_platform labels, unchanged, when every stored tag is neutral. */
function neutralStoredPlatforms(platforms: readonly string[] | null | undefined): string[] {
  const stored = (platforms ?? []).map(platform => platform.trim()).filter(Boolean)
  if (stored.length === 0 || stored.some(platform => !isNeutralPlatform(platform))) return []
  const seen = new Set<string>()
  const kept: string[] = []
  for (const platform of stored) {
    const key = neutralPlatformKey(platform)
    if (seen.has(key)) continue
    seen.add(key)
    kept.push(platform)
  }
  return kept
}

/**
 * Marketplace tags to show on /news/[id], and the list that drives related
 * analysis. Derived from title, summary, and content. Does not read or write
 * the archive beyond the `platforms` array passed in, and only uses that array
 * to keep an already-neutral label when the text names no marketplace.
 */
export function displayPlatformsForNews(article: NewsDisplayPlatformInput): string[] {
  const text = articleSearchText(article)
  const found = [
    ...TEXT_MARKETPLACES.map(detector => ({ id: detector.id, at: firstMatchIndex(text, detector.pattern) })),
    { id: 'target', at: firstMatchIndex(text, TARGET_PATTERN) },
  ]
    .filter(hit => hit.at >= 0)
    .sort((a, b) => a.at - b.at || a.id.localeCompare(b.id))
  const supported: string[] = []
  for (const hit of found) {
    if (!supported.includes(hit.id)) supported.push(hit.id)
  }
  if (supported.length > 0) return supported
  return neutralStoredPlatforms(article.platforms)
}

/**
 * Up to three analysis articles that cover a marketplace named on the news
 * article. No match (Shopify, Target, an empty tag list) returns nothing,
 * rather than the newest analysis on an unrelated marketplace.
 */
export function relatedAnalysisForNews(platforms: readonly string[] | null | undefined): AnalysisArticle[] {
  const lists = newsMarketplaceSlugs(platforms).map(slug => relatedAnalysisForMarketplace(slug, NEWS_ANALYSIS_LIMIT))
  const seen = new Set<string>()
  const picked: AnalysisArticle[] = []
  const depth = Math.max(0, ...lists.map(list => list.length))
  for (let i = 0; i < depth && picked.length < NEWS_ANALYSIS_LIMIT; i++) {
    for (const list of lists) {
      const article = list[i]
      if (!article || seen.has(article.slug)) continue
      seen.add(article.slug)
      picked.push(article)
      if (picked.length >= NEWS_ANALYSIS_LIMIT) break
    }
  }
  return picked
}
