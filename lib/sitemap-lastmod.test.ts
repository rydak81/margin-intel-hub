import { readFileSync, existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import nextConfig from '../next.config.mjs'
import sitemap from '@/app/sitemap'
import { DISALLOW } from '@/app/robots'
import { ANALYSIS_ARTICLES } from '@/lib/analysis'
import { INDEXNOW_KEY } from '@/lib/indexnow'
import {
  FEE_TABLE_BASELINE,
  changeAppliesToCategory,
  contentDate,
  feeCategoryLastChanged,
  feeCompareLastChanged,
  feeMarketplaceLastChanged,
} from '@/lib/sitemap-lastmod'

const day = (value: Date | string | undefined) => (value instanceof Date ? value.toISOString().slice(0, 10) : value)

describe('fee page lastmod', () => {
  it('uses the changelog row for that category, not the shared marketplace verification date', () => {
    expect(feeCategoryLastChanged('walmart', 'apparel-accessories')).toBe('2026-10-16')
    expect(feeCategoryLastChanged('walmart', 'appliances-compact')).toBe('2026-11-19')
    expect(feeCategoryLastChanged('walmart', 'appliances-major')).toBe('2026-11-20')
    expect(feeCategoryLastChanged('walmart', 'baby')).toBe(FEE_TABLE_BASELINE)
    expect(feeCategoryLastChanged('ebay', 'sporting-goods')).toBe('2026-10-16')
    expect(feeCategoryLastChanged('ebay', 'trading-cards')).toBe('2026-11-20')
    expect(feeCategoryLastChanged('ebay', 'trading-cards-store')).toBe('2026-11-20')
    expect(feeCategoryLastChanged('ebay', 'guitars-basses')).toBe('2026-10-16')
    expect(feeCategoryLastChanged('amazon', 'jewelry')).toBe('2026-11-12')
    expect(feeCategoryLastChanged('amazon', 'electronics-accessories')).toBe('2026-10-16')
    expect(feeCategoryLastChanged('amazon', 'beauty')).toBe('2026-10-16')
    expect(feeCategoryLastChanged('amazon', 'grocery')).toBe(FEE_TABLE_BASELINE)
  })

  it('does not treat a changelog typo correction as a fee change', () => {
    expect(changeAppliesToCategory('Baby (October 16 changelog typo)', 'Baby')).toBe(false)
    expect(changeAppliesToCategory('All modelled categories', 'Pre-Owned')).toBe(true)
    expect(changeAppliesToCategory('Baby Products, Beauty, Consumer Electronics, Health & Personal Care, Kitchen', 'Beauty')).toBe(true)
    expect(changeAppliesToCategory('Baby Products, Beauty, Consumer Electronics, Health & Personal Care, Kitchen', 'Jewelry')).toBe(false)
  })

  it('dates a marketplace hub from the later of lastVerified and its changelog', () => {
    expect(feeMarketplaceLastChanged('amazon')).toBe('2026-11-12')
    expect(feeMarketplaceLastChanged('walmart')).toBe('2026-11-20')
    expect(feeMarketplaceLastChanged('etsy')).toBe('2026-11-16')
    expect(feeCompareLastChanged('amazon', 'etsy')).toBe('2026-11-16')
  })
})

describe('content file dates', () => {
  it('uses a recorded git date when it is later than the fallback', () => {
    expect(contentDate('app/pricing/page.tsx', '2026-10-21', { 'app/pricing/page.tsx': '2026-11-16' })).toBe('2026-11-16')
  })
  it('keeps the stable fallback only when no git date was recorded', () => {
    expect(contentDate('app/pricing/page.tsx', '2026-10-21', {})).toBe('2026-10-21')
    expect(contentDate('app/tools/page.tsx', '2026-10-16', { 'app/tools/page.tsx': '2026-09-01' })).toBe('2026-09-01')
    expect(contentDate(['lib/forecasts.ts', 'app/intelligence/forecasts/page.tsx'], '2026-10-16', {
      'lib/forecasts.ts': '2026-10-20',
      'app/intelligence/forecasts/page.tsx': '2026-10-29',
    })).toBe('2026-10-29')
  })
})

describe('sitemap lastmod', () => {
  it('dates analysis pages from updatedOn and fee pages from the category change', async () => {
    const entries = await sitemap()
    const lastmod = (path: string) => {
      const entry = entries.find(item => item.url === `https://marketplacebeta.com${path}`)
      expect(entry, path).toBeDefined()
      return day(entry!.lastModified as Date)
    }
    for (const article of ANALYSIS_ARTICLES) {
      expect(lastmod(`/intelligence/analysis/${article.slug}`), article.slug).toBe(article.updatedOn)
    }
    expect(lastmod('/fees/walmart/apparel-accessories')).toBe('2026-10-16')
    expect(lastmod('/fees/walmart/appliances-major')).toBe('2026-11-20')
    expect(lastmod('/fees/ebay/trading-cards')).toBe('2026-11-20')
    expect(lastmod('/fees/amazon/grocery')).toBe(FEE_TABLE_BASELINE)
    expect(lastmod('/fees/amazon')).toBe('2026-11-12')
    const days = entries.map(entry => day(entry.lastModified as Date))
    expect(days.every(value => typeof value === 'string' && value !== undefined)).toBe(true)
    expect(new Set(days).size).toBeGreaterThan(8)
    const buildDay = new Date().toISOString().slice(0, 10)
    expect(days.every(value => value === buildDay)).toBe(false)
  })

  it('serves the IndexNow key file with no redirect or robots block', async () => {
    expect(readFileSync(`public/${INDEXNOW_KEY}.txt`, 'utf8')).toBe(INDEXNOW_KEY)
    expect(existsSync('middleware.ts')).toBe(false)
    expect(existsSync('proxy.ts')).toBe(false)
    const redirects = await nextConfig.redirects!()
    const path = `/${INDEXNOW_KEY}.txt`
    expect(redirects.map(rule => rule.source)).not.toContain(path)
    for (const rule of redirects) {
      const catchAll = rule.source === '/:path*' || rule.source === '/(.*)' || rule.source === '/:file.txt'
      const wwwOnly = rule.has?.some(item => item.type === 'host' && item.value === 'www.marketplacebeta.com')
      expect(catchAll && !wwwOnly).toBe(false)
    }
    expect(DISALLOW.every(prefix => !path.startsWith(prefix))).toBe(true)
  })
})
