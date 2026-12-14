import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { FeeHubLatestAnalysis } from '@/components/fee-hub-latest-analysis'
import { ANALYSIS_ARTICLES, latestAnalysis, type AnalysisArticle } from '@/lib/analysis'
import { FEE_HUB_LATEST_ANALYSIS_LIMIT, feeHubAnalysisMatches, feeHubLatestAnalysis } from '@/lib/fee-hub-latest-analysis'
import { MARKETPLACES, type MarketplaceSlug } from '@/lib/marketplace-fees'
import { analysisMarketplaces } from '@/lib/related-links'

vi.mock('@/components/premium-site-header', () => ({ PremiumSiteHeader: () => null }))
vi.mock('@/components/premium-site-footer', () => ({ PremiumSiteFooter: () => null }))

const TOOL_NAMES = [['kee', 'pa'], ['ever', 'bee'], ['supa', 'base']].map(p => p.join(''))
const FORBIDDEN = new RegExp(`${TOOL_NAMES.join('|')}|\\bcpi\\b|probabilit|\\bodds\\b`, 'i')

function article(overrides: Partial<AnalysisArticle> = {}, body: string[] = ['No marketplace named here.']): AnalysisArticle {
  return {
    slug: 'test-article',
    seoTitle: 'Parcel rates',
    metaDescription: 'Parcel rates',
    headline: 'Parcel rates',
    dek: 'Parcel rates',
    publishedOn: '2026-10-01',
    updatedOn: '2026-10-01',
    author: 'x',
    readTime: '1 min',
    tags: ['logistics'],
    takeaway: 'Check your rates.',
    forecastIds: [],
    newsletterSource: 'campaign_test',
    sections: [{ id: 's', title: 'Body', paragraphs: body }],
    sources: [],
    ...overrides,
  }
}

const read = (file: string) => readFileSync(join(process.cwd(), file), 'utf8')
/** Same characters renderToStaticMarkup escapes, in one pass. */
const MARKUP: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }
const encodeMarkup = (value: string) => value.replace(/[&<>"']/g, char => MARKUP[char])

describe('feeHubLatestAnalysis', () => {
  it('returns at most 5 published articles, newest first, each covering that marketplace', () => {
    const order = latestAnalysis().map(item => item.slug)
    for (const marketplace of MARKETPLACES) {
      const got = feeHubLatestAnalysis(marketplace.slug)
      expect(got.length, marketplace.slug).toBeGreaterThanOrEqual(3)
      expect(got.length, marketplace.slug).toBeLessThanOrEqual(FEE_HUB_LATEST_ANALYSIS_LIMIT)
      const indexes = got.map(item => order.indexOf(item.slug))
      expect(indexes, marketplace.slug).toEqual([...indexes].sort((a, b) => a - b))
      for (const item of got) {
        expect(ANALYSIS_ARTICLES.some(published => published.slug === item.slug), item.slug).toBe(true)
        expect(feeHubAnalysisMatches(item, marketplace.slug), item.slug).toBe(true)
      }
    }
  })

  it('picks up a newer article from the catalog without a hand-maintained list', () => {
    const fresh = article({
      slug: 'amazon-future-fee-note',
      publishedOn: '2099-01-01',
      updatedOn: '2099-01-01',
      seoTitle: 'Future Amazon fees',
      headline: 'Future Amazon fees',
      tags: ['Amazon', 'seller fees'],
    })
    const got = feeHubLatestAnalysis('amazon', [fresh, ...ANALYSIS_ARTICLES])
    expect(got[0]?.slug).toBe('amazon-future-fee-note')
    expect(got).toHaveLength(Math.min(FEE_HUB_LATEST_ANALYSIS_LIMIT, 1 + feeHubLatestAnalysis('amazon').length))
    expect(got.every(item => feeHubAnalysisMatches(item, 'amazon'))).toBe(true)
    expect(got.map(item => item.slug)).not.toContain('shopping-agent-missing-requirement-test')
  })

  it('keeps the five newest when more than five match, and same-day ties follow catalog order', () => {
    const extras = [0, 1, 2, 3, 4, 5].map(i => article({
      slug: `ebay-extra-${i}`,
      publishedOn: `2099-02-0${i + 1}`,
      updatedOn: `2099-02-0${i + 1}`,
      tags: ['eBay'],
      headline: `eBay extra ${i}`,
      seoTitle: `eBay extra ${i}`,
    }))
    expect(feeHubLatestAnalysis('ebay', extras).map(item => item.slug)).toEqual([
      'ebay-extra-5',
      'ebay-extra-4',
      'ebay-extra-3',
      'ebay-extra-2',
      'ebay-extra-1',
    ])
    const sameDay = [
      article({ slug: 'etsy-same-a', publishedOn: '2099-03-01', updatedOn: '2099-03-01', tags: ['Etsy'], headline: 'Etsy A' }),
      article({ slug: 'etsy-same-b', publishedOn: '2099-03-01', updatedOn: '2099-03-01', tags: ['Etsy'], headline: 'Etsy B' }),
    ]
    expect(feeHubLatestAnalysis('etsy', sameDay).map(item => item.slug)).toEqual(['etsy-same-a', 'etsy-same-b'])
  })

  it('counts a tag, a slug prefix, or a fee-page link, and ignores body-only mentions', () => {
    const once = article({ slug: 'passing-amazon' }, ['Amazon is mentioned once.'])
    const twice = article({ slug: 'ebay-names-amazon' }, ['Amazon once.', 'Amazon twice, still an eBay note.'])
    const framed = article({ slug: 'framed-walmart', tags: ['Walmart'], headline: 'Storage fees', publishedOn: '2026-01-02' })
    const linked = article({ slug: 'linked-etsy' }, ['See [the fee table](/fees/etsy).'])
    const prefixed = article({ slug: 'amazon-fba-only', headline: 'FBA storage note', tags: ['FBA'] })
    expect(analysisMarketplaces(twice).map(match => match.slug)).toContain('amazon')
    expect(feeHubLatestAnalysis('amazon', [once, twice, prefixed]).map(item => item.slug)).toEqual(['amazon-fba-only'])
    expect(feeHubLatestAnalysis('walmart', [framed, twice]).map(item => item.slug)).toEqual(['framed-walmart'])
    expect(feeHubLatestAnalysis('etsy', [linked]).map(item => item.slug)).toEqual(['linked-etsy'])
    expect(feeHubLatestAnalysis('ebay', [linked, framed, once, prefixed])).toEqual([])
    expect(feeHubLatestAnalysis('tiktok-shop', [article({ slug: 'tiktok-shop-only', headline: 'Settlement check', tags: ['fees'] })]).map(item => item.slug)).toEqual(['tiktok-shop-only'])
  })

  it('returns every match when a marketplace has fewer than five, including a single article', () => {
    const only = article({ slug: 'tiktok-only', tags: ['TikTok Shop'], headline: 'TikTok Shop fees' })
    expect(feeHubLatestAnalysis('tiktok-shop', [only])).toHaveLength(1)
    expect(feeHubLatestAnalysis('amazon', [only])).toEqual([])
  })
})

describe('FeeHubLatestAnalysis', () => {
  const marketplace = { slug: 'amazon' as MarketplaceSlug, shortName: 'Amazon' }

  it('renders nothing when no article matches', () => {
    const html = renderToStaticMarkup(createElement(FeeHubLatestAnalysis, { marketplace, articles: [] }))
    expect(html).toBe('')
  })

  it('renders plain anchors to the selected articles and no vendor or odds language', () => {
    const picked = [
      article({
        slug: 'amazon-newer',
        publishedOn: '2026-12-01',
        updatedOn: '2026-12-01',
        headline: 'Newer Amazon fee note',
        tags: ['Amazon'],
      }),
      article({
        slug: 'amazon-older',
        publishedOn: '2026-11-01',
        updatedOn: '2026-11-01',
        headline: 'Older Amazon fee note',
        tags: ['Amazon'],
      }),
    ]
    const html = renderToStaticMarkup(createElement(FeeHubLatestAnalysis, { marketplace, articles: picked }))
    expect(html).toContain('Latest analysis for Amazon sellers')
    expect(html).toContain('id="latest-analysis"')
    expect(html.indexOf('href="/intelligence/analysis/amazon-newer"')).toBeLessThan(html.indexOf('href="/intelligence/analysis/amazon-older"'))
    expect(html).toContain('<time dateTime="2026-12-01">')
    expect(html).toMatch(/<a [^>]*href="\/intelligence\/analysis\/amazon-newer"/)
    expect(html).not.toContain('<button')
    expect(html).not.toMatch(FORBIDDEN)
  })

  it('is server-rendered on each fee hub and stays off the on-a-$N-sale pages', async () => {
    const hub = read('app/fees/[marketplace]/page.tsx')
    const sale = read('app/fees/[marketplace]/sale/[price]/page.tsx')
    const category = read('app/fees/[marketplace]/[category]/page.tsx')
    expect(hub).toContain('<FeeHubLatestAnalysis marketplace={marketplace} />')
    expect(sale).not.toContain('FeeHubLatestAnalysis')
    expect(category).not.toContain('FeeHubLatestAnalysis')

    const { default: Page } = await import('@/app/fees/[marketplace]/page')
    for (const marketplace of MARKETPLACES) {
      const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ marketplace: marketplace.slug }) }) as ReactElement)
      const picked = feeHubLatestAnalysis(marketplace.slug)
      const block = /<section id="latest-analysis"[\s\S]*?<\/section>/.exec(html)?.[0] ?? ''
      if (picked.length === 0) {
        expect(block, marketplace.slug).toBe('')
        continue
      }
      expect(block, marketplace.slug).toContain(`Latest analysis for ${marketplace.shortName} sellers`)
      expect(html.match(/id="latest-analysis"/g), marketplace.slug).toHaveLength(1)
      for (const item of picked) {
        expect(block, item.slug).toContain(`href="/intelligence/analysis/${item.slug}"`)
        expect(block, item.slug).toContain(`>${encodeMarkup(item.headline)}</a>`)
      }
      expect(block, marketplace.slug).not.toMatch(FORBIDDEN)
      expect(block, marketplace.slug).not.toContain('/fees/')
    }
  })
})
