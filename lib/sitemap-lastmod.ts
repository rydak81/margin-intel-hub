/**
 * Per-URL sitemap lastmod.
 *
 * Fee pages use the newest fee-changelog row that actually changed that category.
 * Pages with their own published/updated dates keep those. Other pages use the
 * last git commit date of their content file when that date was recorded at
 * build time (lib/content-lastmod.json). A shallow clone keeps the committed
 * date when the only visible commit is the history boundary. Nothing here
 * uses the build clock.
 */
import { FEE_CHANGELOG, type FeeChangelogEntry } from '@/lib/fee-changelog'
import { getCategory, getMarketplace, MARKETPLACES } from '@/lib/marketplace-fees'
import contentDatesJson from '@/lib/content-lastmod.json'

const contentDates: Record<string, string> = contentDatesJson

/** First full re-verification recorded in the fee changelog. */
export const FEE_TABLE_BASELINE = '2026-10-16'

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

export function contentDate(
  files: string | readonly string[],
  fallback: string,
  dates: Record<string, string> = contentDates,
): string {
  const list = typeof files === 'string' ? [files] : files
  let best = ''
  for (const file of list) {
    const date = dates[file]
    if (typeof date === 'string' && ISO_DAY.test(date) && date > best) best = date
  }
  return best || fallback
}

/** Lowercase, drop parentheticals, treat "&" as "and". */
export function normFeeLabel(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const MARKETPLACE_WIDE = new Set(['all modelled categories', 'all categories'])

/**
 * Changelog phrases that no longer match the current category label exactly.
 * Values are normalized labels.
 */
const LABEL_ALIASES: Record<string, readonly string[]> = {
  'video games': ['software and computer video games'],
  'shoes handbags and sunglasses': ['shoes handbags backpacks and sunglasses'],
  'clothing shoes and accessories': ['clothing and accessories'],
  'jewelry and watches': ['jewelry'],
  'musical instruments and gear': ['guitars and basses'],
}

/** Changelog rows that correct the log itself, not the fee table. */
function isChangelogMeta(category: string): boolean {
  return /typo|changelog|calculator notes|hub summary|per-order fee/i.test(category)
}

export function changeAppliesToCategory(changeCategory: string, categoryLabel: string): boolean {
  if (isChangelogMeta(changeCategory)) return false
  const change = normFeeLabel(changeCategory)
  const label = normFeeLabel(categoryLabel)
  if (!change || !label) return false
  if (MARKETPLACE_WIDE.has(change)) return true
  if (change === label) return true
  if (LABEL_ALIASES[change]?.includes(label)) return true
  const parts = changeCategory.split(',').map(part => normFeeLabel(part)).filter(Boolean)
  if (parts.length >= 2 && parts.some(part => part === label)) return true
  if (change.startsWith(`${label} `) || label.startsWith(`${change} `)) return true
  return false
}

/** Newest changelog date for this category, or the baseline when it was never named. */
export function feeCategoryLastChanged(
  marketplaceSlug: string,
  categorySlug: string,
  changelog: readonly FeeChangelogEntry[] = FEE_CHANGELOG,
): string {
  const category = getCategory(marketplaceSlug, categorySlug)
  if (!category) return getMarketplace(marketplaceSlug)?.lastVerified ?? FEE_TABLE_BASELINE
  let latest = ''
  for (const entry of changelog) {
    for (const change of entry.changes) {
      if (change.marketplace !== marketplaceSlug) continue
      if (!changeAppliesToCategory(change.category, category.label)) continue
      if (entry.date > latest) latest = entry.date
    }
  }
  return latest || FEE_TABLE_BASELINE
}

/** Marketplace hub: the later of lastVerified and any changelog row for that marketplace. */
export function feeMarketplaceLastChanged(
  marketplaceSlug: string,
  changelog: readonly FeeChangelogEntry[] = FEE_CHANGELOG,
): string {
  const marketplace = getMarketplace(marketplaceSlug)
  let latest = marketplace?.lastVerified ?? FEE_TABLE_BASELINE
  for (const entry of changelog) {
    if (!entry.changes.some(change => change.marketplace === marketplaceSlug)) continue
    if (entry.date > latest) latest = entry.date
  }
  return latest
}

export function feeCompareLastChanged(slugA: string, slugB: string): string {
  const a = feeMarketplaceLastChanged(slugA)
  const b = feeMarketplaceLastChanged(slugB)
  return a > b ? a : b
}

export function feeHubLastChanged(): string {
  return MARKETPLACES.reduce((latest, marketplace) => {
    const date = feeMarketplaceLastChanged(marketplace.slug)
    return date > latest ? date : latest
  }, FEE_TABLE_BASELINE)
}
