/**
 * Marketplaces a news article actually names.
 *
 * `articles.platforms` is often the feed's default list (`news_sources.platform`),
 * copied onto every item at ingest. Tags and fee links use this helper instead.
 * Only a new aggregate insert stores the mention list. Updates of existing rows
 * do not. No mention means no tags — not Amazon, eBay, and Walmart.
 *
 * A name matches as a whole word, case-insensitive, the same way
 * `countMentions` does in lib/related-links.ts. URLs are removed first so
 * `ebay.com` in a link does not count as a mention.
 */
import { getMarketplace, MARKETPLACES, type MarketplaceSlug } from '@/lib/marketplace-fees'

export interface NewsMentionInput {
  title?: string | null
  summary?: string | null
  body?: string | null
}

export interface MentionedMarketplace {
  /** Stored on `articles.platforms`. `tiktok` is the existing row value for TikTok Shop. */
  tag: string
  label: string
  /** Set only when `/fees/[marketplace]` exists for this marketplace. */
  feeSlug: MarketplaceSlug | null
}

interface MentionSpec extends MentionedMarketplace {
  name: string
  shortName: string
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const EXTRA_MENTIONS: MentionSpec[] = [
  { tag: 'shopify', label: 'Shopify', feeSlug: null, name: 'Shopify', shortName: 'Shopify' },
  { tag: 'temu', label: 'Temu', feeSlug: null, name: 'Temu', shortName: 'Temu' },
]

function mentionSpecs(): MentionSpec[] {
  const hubs: MentionSpec[] = MARKETPLACES.flatMap(marketplace => {
    const live = getMarketplace(marketplace.slug)
    if (!live) return []
    return [{
      tag: live.slug === 'tiktok-shop' ? 'tiktok' : live.slug,
      label: live.shortName,
      feeSlug: live.slug,
      name: live.name,
      shortName: live.shortName,
    }]
  })
  return [...hubs, ...EXTRA_MENTIONS]
}

function mentionsName(text: string, spec: Pick<MentionSpec, 'name' | 'shortName'>): boolean {
  const names = [...new Set([spec.name, spec.shortName])].sort((a, b) => b.length - a.length)
  const pattern = new RegExp(`(?<![A-Za-z0-9])(?:${names.map(escapeRegExp).join('|')})(?![A-Za-z0-9])`, 'i')
  return pattern.test(text)
}

function articleText(input: NewsMentionInput): string {
  return [input.title, input.summary, input.body]
    .filter((part): part is string => typeof part === 'string' && part.trim() !== '')
    .join('\n')
    .replace(/https?:\/\/\S+/gi, ' ')
}

/** Fee-hub marketplaces first (table order), then Shopify and Temu. Empty when none are named. */
export function marketplacesMentioned(input: NewsMentionInput): MentionedMarketplace[] {
  const text = articleText(input)
  if (!text.trim()) return []
  return mentionSpecs()
    .filter(spec => mentionsName(text, spec))
    .map(({ tag, label, feeSlug }) => ({ tag, label, feeSlug }))
}

/** Platform tags to store. Ignores any feed default; an article that names none stores []. */
export function newsStoredPlatforms(input: NewsMentionInput): string[] {
  return marketplacesMentioned(input).map(marketplace => marketplace.tag)
}

export interface ListingArticleText {
  title?: string | null
  summary?: string | null
  aiSummary?: string | null
  fullContent?: string | null
  body?: string | null
}

/** Tags for /news cards. Read from title, summary, and body. Does not use stored platforms. */
export function listingMarketplaces(article: ListingArticleText): MentionedMarketplace[] {
  const summary = [article.summary, article.aiSummary].filter((part): part is string => typeof part === 'string' && part.trim() !== '').join('\n')
  return marketplacesMentioned({
    title: article.title,
    summary,
    body: article.fullContent ?? article.body,
  })
}

export interface NewsFeeLink {
  href: string
  label: string
}

/** Links to fee hubs that exist in this repo. Shopify and Temu are tagged but not linked. */
export function newsFeeLinks(mentioned: readonly MentionedMarketplace[]): NewsFeeLink[] {
  const links: NewsFeeLink[] = []
  for (const marketplace of mentioned) {
    if (!marketplace.feeSlug || !getMarketplace(marketplace.feeSlug)) continue
    const href = `/fees/${marketplace.feeSlug}`
    if (links.some(link => link.href === href)) continue
    links.push({ href, label: `${marketplace.label} fees` })
  }
  return links
}
