import { existsSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ANALYSIS_ARTICLES, latestAnalysis, parseInlineLinks } from '@/lib/analysis'
// Included from this file so the fee-hub tests run without editing vitest.config.ts.
import './fee-hub-latest-analysis.test'
import { HISTORICAL_SLUGS, assembleArticles } from '@/lib/analysis/sort-articles'
import { SITE_NAVIGATION } from '@/lib/site-navigation'
import { FORECASTS } from '@/lib/forecasts'
import { newsletterSource } from '@/lib/newsletter-source'
import { AMAZON_PEAK_PATH, AMAZON_PEAK_TITLE, PUBLISHED_ON as AMAZON_PEAK_PUBLISHED } from '@/lib/amazon-holiday-peak-2026'
import { newerCoverageLinks, newerCoveragePath } from '@/lib/newer-coverage'

const allText = (a: (typeof ANALYSIS_ARTICLES)[number]) => [
  a.seoTitle, a.metaDescription, a.headline, a.dek, a.takeaway,
  ...a.sections.flatMap(s => [s.title, ...s.paragraphs, ...(s.bullets ?? []), ...(s.table ? [s.table.caption, ...s.table.headings, ...s.table.rows.flat()] : [])]),
].join('\n')

const INTERNAL_PREFIXES = ['/intelligence', '/intelligence/forecasts', '/intelligence/dossier', '/intelligence/pressure-index', '/fees', '/newsletter', '/guides', '/tools', '/research', '/answers']

describe('analysis articles', () => {
  it('have unique slugs and valid ISO dates', () => {
    expect(new Set(ANALYSIS_ARTICLES.map(a => a.slug)).size).toBe(ANALYSIS_ARTICLES.length)
    for (const a of ANALYSIS_ARTICLES) {
      expect(a.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(a.publishedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(a.updatedOn >= a.publishedOn).toBe(true)
    }
  })

  it('keep SEO fields within length limits', () => {
    for (const a of ANALYSIS_ARTICLES) {
      expect(a.seoTitle.length).toBeLessThan(60)
      expect(a.metaDescription.length).toBeLessThan(155)
    }
  })

  it('keeps the trading-card and per-order titles, and allows the approved suffix band', () => {
    const bySlug = Object.fromEntries(ANALYSIS_ARTICLES.map(a => [a.slug, a.seoTitle]))
    expect(bySlug['ebay-trading-card-fees-2026-store-break-even']).toBe('eBay Trading Card Fees 2026: 13.25%, or 12.35% With a Store')
    expect(bySlug['ebay-per-order-fee-2026-under-10']).toBe('eBay Per-Order Fee 2026: $0.30 Under $10')
    expect(bySlug['ebay-guitar-fees-2026-6-7-percent']).toBe('eBay Guitar Fees: 6.7% vs 13.6% for Other Gear')
    expect(bySlug['ieepa-tariff-refunds-marketplace-sellers']).toBe('IEEPA Tariff Refunds: Amazon & Marketplace Sellers')
    const suffix = ' | MarketplaceBeta'
    expect((bySlug['ebay-guitar-fees-2026-6-7-percent'] + suffix).length).toBe(64)
    expect((bySlug['ieepa-tariff-refunds-marketplace-sellers'] + suffix).length).toBe(68)
    expect((bySlug['holiday-shipping-cutoffs-2026-small-sellers'] + suffix).length).toBe(62)
  })

  it('use an allowlisted newsletter source', () => {
    for (const a of ANALYSIS_ARTICLES) expect(newsletterSource(`?source=${a.newsletterSource}`)).toBe(`newsletter_${a.newsletterSource}`)
  })

  it('reference only real forecasts and never show odds', () => {
    const ids = new Set(FORECASTS.map(f => f.id))
    for (const a of ANALYSIS_ARTICLES) {
      for (const id of a.forecastIds) expect(ids.has(id)).toBe(true)
      expect(allText(a)).not.toMatch(/probabilit|\bodds\b|\blikelihood of F\d/i)
    }
  })

  it('do not name internal data vendors or the old index abbreviation', () => {
    for (const a of ANALYSIS_ARTICLES) expect(allText(a)).not.toMatch(/keepa|everbee|supabase|\bCPI\b/i)
  })

  it('link internally only to known sections and cite at least one source', () => {
    for (const a of ANALYSIS_ARTICLES) {
      expect(a.sources.length).toBeGreaterThan(0)
      const links = a.sections.flatMap(s => [...s.paragraphs, ...(s.bullets ?? [])]).flatMap(parseInlineLinks).filter(p => p.href)
      for (const l of links) {
        if (l.href!.startsWith('/')) expect(INTERNAL_PREFIXES.some(p => l.href === p || l.href!.startsWith(`${p}/`))).toBe(true)
        else expect(l.href).toMatch(/^https:\/\//)
      }
    }
  })
})

describe('parseInlineLinks', () => {
  it('splits markdown-style links and keeps plain text', () => {
    expect(parseInlineLinks('See [the scorecard](/intelligence/forecasts) now.')).toEqual([
      { text: 'See ' }, { text: 'the scorecard', href: '/intelligence/forecasts' }, { text: ' now.' },
    ])
    expect(parseInlineLinks('No links here')).toEqual([{ text: 'No links here' }])
  })
})

describe('analysis discovery', () => {
  it('is in the main navigation', () => {
    expect(SITE_NAVIGATION.some(item => item.href === '/intelligence/analysis')).toBe(true)
  })
  it('keeps published articles in their existing order and inserts a newer article ahead of an older one', () => {
    const published = (HISTORICAL_SLUGS as readonly string[])
    expect(ANALYSIS_ARTICLES.map(a => a.slug).filter(slug => published.includes(slug))).toEqual([...published])
    const older = { slug: 'fixture-older-article', publishedOn: '2026-11-12' }
    const newer = { slug: 'fixture-newer-article', publishedOn: '2026-11-13' }
    const slugs = assembleArticles([...ANALYSIS_ARTICLES, older, newer]).map(a => a.slug)
    expect(slugs.filter(slug => (HISTORICAL_SLUGS as readonly string[]).includes(slug))).toEqual([...HISTORICAL_SLUGS])
    expect(slugs.indexOf(newer.slug)).toBeLessThan(slugs.indexOf(older.slug))
    expect(slugs.indexOf(newer.slug)).toBeLessThan(slugs.indexOf('amazon-030-minimum-referral-fee-categories-2026'))
    expect(slugs.indexOf(older.slug)).toBeLessThan(slugs.indexOf('etsy-ddp-us-orders-2026-duty-paid-pricing'))
  })
  it('lists newest first and honours the limit', () => {
    const all = latestAnalysis()
    for (let i = 1; i < all.length; i++) expect(all[i - 1].publishedOn >= all[i].publishedOn).toBe(true)
    expect(latestAnalysis(1).length).toBe(Math.min(1, ANALYSIS_ARTICLES.length))
  })
})

/** Analysis slugs live on the dynamic route; every other reference must be a real page file. */
function publishedRouteExists(href: string): boolean {
  const analysis = /^\/intelligence\/analysis\/([a-z0-9-]+)$/.exec(href)
  if (analysis) return ANALYSIS_ARTICLES.some(article => article.slug === analysis[1])
  return existsSync(`app${href}/page.tsx`)
}

describe('newer coverage', () => {
  it('every referenced path is another published page', () => {
    for (const article of ANALYSIS_ARTICLES) {
      const links = newerCoverageLinks(article, ANALYSIS_ARTICLES)
      expect(links).toHaveLength(article.newerCoverage?.length ?? 0)
      for (const link of links) {
        expect(publishedRouteExists(link.href), `${article.slug} -> ${link.href}`).toBe(true)
        expect(link.href).not.toBe(`/intelligence/analysis/${article.slug}`)
        expect(link.title.length).toBeGreaterThan(0)
      }
    }
  })

  it('lists later parcel and peak pages on the dated surcharge calendar only', () => {
    const listed = ANALYSIS_ARTICLES.filter(article => article.newerCoverage?.length)
    expect(listed.map(article => article.slug)).toEqual(['q4-2026-parcel-surcharge-calendar'])
    const article = listed[0]
    const ups = ANALYSIS_ARTICLES.find(item => item.slug === 'ups-fedex-2027-rate-increase-small-sellers')!
    const usps = ANALYSIS_ARTICLES.find(item => item.slug === 'usps-january-2027-price-change-fuel-surcharge')!
    expect(newerCoverageLinks(article, ANALYSIS_ARTICLES)).toEqual([
      { href: '/intelligence/analysis/ups-fedex-2027-rate-increase-small-sellers', title: ups.headline },
      { href: '/intelligence/analysis/usps-january-2027-price-change-fuel-surcharge', title: usps.headline },
      { href: AMAZON_PEAK_PATH, title: AMAZON_PEAK_TITLE },
    ])
    expect(ups.publishedOn > article.publishedOn).toBe(true)
    expect(usps.publishedOn > article.publishedOn).toBe(true)
    expect(AMAZON_PEAK_PUBLISHED > article.publishedOn).toBe(true)
    expect(newerCoveragePath('ups-fedex-2027-rate-increase-small-sellers')).toBe('/intelligence/analysis/ups-fedex-2027-rate-increase-small-sellers')
    expect(() => newerCoverageLinks({ slug: article.slug, newerCoverage: ['/not-a-page'] }, ANALYSIS_ARTICLES)).toThrow(/no published page/)
    expect(() => newerCoverageLinks({ slug: ups.slug, newerCoverage: [ups.slug] }, ANALYSIS_ARTICLES)).toThrow(/itself/)
    expect(() => newerCoveragePath('https://example.com/fees')).toThrow(/site path/)
  })

  it('renders the callout under the date on that page only', async () => {
    const { default: Page } = await import('@/app/intelligence/analysis/[slug]/page')
    const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ slug: 'q4-2026-parcel-surcharge-calendar' }) }))
    const marker = html.indexOf('id="newer-coverage-label"')
    const dateAt = Math.max(html.indexOf('dateTime="2026-10-20"'), html.indexOf('datetime="2026-10-20"'))
    expect(dateAt).toBeGreaterThan(-1)
    expect(marker).toBeGreaterThan(html.indexOf('<h1'))
    expect(marker).toBeGreaterThan(dateAt)
    expect(marker).toBeLessThan(html.indexOf('The decision'))
    expect(html).toContain('>Newer coverage<')
    for (const link of newerCoverageLinks(ANALYSIS_ARTICLES.find(article => article.slug === 'q4-2026-parcel-surcharge-calendar')!, ANALYSIS_ARTICLES)) {
      expect(html).toContain(`href="${link.href}"`)
      expect(html).toContain(link.title.includes("'") ? link.title.replaceAll("'", '&#x27;') : link.title)
    }
    expect(html).toContain('href="/newsletter?source=campaign_q4_parcel_surcharges#subscribe"')
    expect(html).toContain('data-cta="brief_signup"')
    const other = renderToStaticMarkup(await Page({ params: Promise.resolve({ slug: 'ups-fedex-2027-rate-increase-small-sellers' }) }))
    expect(other).not.toContain('id="newer-coverage-label"')
    expect(other).not.toContain('>Newer coverage<')
  })
})
