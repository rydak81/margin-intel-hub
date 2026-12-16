import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { NewsFeesAndAnalysis } from '@/components/news-fees-and-analysis'
import { MARKETPLACES } from '@/lib/marketplace-fees'
import { listingMarketplaces, marketplacesMentioned, newsFeeLinks, newsStoredPlatforms } from '@/lib/news-marketplaces'
import { buildOperatorBriefing } from '@/lib/operator-briefing'
import type { ClassifiedArticle } from '@/lib/ai-classifier'
import { relatedAnalysisForNews } from '@/lib/news-article-seo'
import { countMentions } from '@/lib/related-links'

/** Text from marketplacebeta.com/news/art_cgfpgl. The live page tags this amazon, ebay, walmart. */
const TIKTOK_SHOP_ARTICLE = {
  title: 'TikTok Shop Account Health Rating update',
  summary: 'News from Social United today that all TikTok Shop sellers need to be aware of – starting on the 17th of December 2026, TikTok are updating how certain policy violations affect your Account Health Rating (AHR).',
  body: 'Any violations issued before then will keep their original AHR deduction. Social United offer a free TikTok Shop audit. Phase 1 starts 17 December 2026.',
}

const FORBIDDEN = /threecolts|marginpro|marketplace pulse|cedcommerce|keepa|everbee|\/tools\/repricer|probability|not human-reviewed/i

describe('marketplacesMentioned', () => {
  it('matches each fee-hub marketplace the same way countMentions does', () => {
    for (const marketplace of MARKETPLACES) {
      const text = `Sellers on ${marketplace.name} and ${marketplace.shortName} should check fees.`
      const found = marketplacesMentioned({ title: text }).some(mention => mention.feeSlug === marketplace.slug)
      expect(found).toBe(countMentions(text, marketplace) > 0)
    }
  })

  it('reads a TikTok Shop article as TikTok Shop, not the amazon/ebay/walmart feed default', () => {
    const mentioned = marketplacesMentioned(TIKTOK_SHOP_ARTICLE)
    expect(mentioned.map(mention => mention.tag)).toEqual(['tiktok'])
    expect(mentioned.map(mention => mention.label)).toEqual(['TikTok Shop'])
    expect(newsStoredPlatforms(TIKTOK_SHOP_ARTICLE)).toEqual(['tiktok'])
    expect(newsFeeLinks(mentioned)).toEqual([{ href: '/fees/tiktok-shop', label: 'TikTok Shop fees' }])
  })

  it('returns no tags when the article names no marketplace', () => {
    const text = { title: 'Fuel surcharge rises', summary: 'Carriers added a fee.', body: 'No marketplace is named.' }
    expect(marketplacesMentioned(text)).toEqual([])
    expect(newsStoredPlatforms(text)).toEqual([])
    expect(newsStoredPlatforms({})).toEqual([])
  })

  it('ignores a name inside a longer word and inside a URL', () => {
    expect(newsStoredPlatforms({ title: 'amazonian walmarts petsy' })).toEqual([])
    expect(newsStoredPlatforms({ title: 'Help page', body: 'See https://www.ebay.com/help/selling for the schedule.' })).toEqual([])
    expect(newsStoredPlatforms({ title: 'eBay fee change', body: 'eBay raised the final value fee.' })).toEqual(['ebay'])
  })

  it('returns fee-hub marketplaces in table order, and tags Shopify and Temu without fee links', () => {
    expect(newsStoredPlatforms({ title: 'Etsy, eBay, Walmart and Amazon' })).toEqual(['amazon', 'walmart', 'ebay', 'etsy'])
    const extras = marketplacesMentioned({ title: 'Shopify adds a checkout rule and Temu expands' })
    expect(extras.map(mention => mention.tag)).toEqual(['shopify', 'temu'])
    expect(extras.every(mention => mention.feeSlug === null)).toBe(true)
    expect(newsFeeLinks(extras)).toEqual([])
    const hrefs = newsFeeLinks(marketplacesMentioned({
      title: 'Amazon, Walmart, TikTok Shop, eBay, Etsy, Shopify and Temu',
    })).map(link => link.href)
    expect(hrefs).toEqual(['/fees/amazon', '/fees/walmart', '/fees/tiktok-shop', '/fees/ebay', '/fees/etsy'])
    for (const href of hrefs) expect(MARKETPLACES.some(marketplace => href === `/fees/${marketplace.slug}`)).toBe(true)
  })
})

describe('NewsFeesAndAnalysis', () => {
  it('links the TikTok Shop fee hub and at most three analysis pages', () => {
    const html = renderToStaticMarkup(createElement(NewsFeesAndAnalysis, {
      mentions: marketplacesMentioned(TIKTOK_SHOP_ARTICLE),
    }))
    expect(html).toContain('Fees and analysis for this marketplace')
    expect(html).toContain('href="/fees/tiktok-shop"')
    expect(html).toContain('TikTok Shop fees')
    expect(html).not.toContain('/fees/amazon')
    expect(html).not.toContain('/fees/ebay')
    expect(html).not.toContain('/fees/walmart')
    const analysis = relatedAnalysisForNews(['tiktok'])
    expect(analysis.length).toBeGreaterThan(0)
    expect(analysis.length).toBeLessThanOrEqual(3)
    const analysisHrefs = [...html.matchAll(/href="(\/intelligence\/analysis\/[^"]+)"/g)].map(match => match[1])
    expect(analysisHrefs).toEqual(analysis.map(article => `/intelligence/analysis/${article.slug}`))
    expect(html).not.toMatch(FORBIDDEN)
  })

  it('renders nothing when no fee hub or analysis matches', () => {
    expect(renderToStaticMarkup(createElement(NewsFeesAndAnalysis, { mentions: [] }))).toBe('')
    const shopify = marketplacesMentioned({ title: 'Shopify checkout change' })
    expect(shopify).toHaveLength(1)
    expect(renderToStaticMarkup(createElement(NewsFeesAndAnalysis, { mentions: shopify }))).toBe('')
  })

  it('uses the plural heading when more than one fee hub is named', () => {
    const html = renderToStaticMarkup(createElement(NewsFeesAndAnalysis, {
      mentions: marketplacesMentioned({ title: 'Amazon and eBay fees' }),
    }))
    expect(html).toContain('Fees and analysis for these marketplaces')
    expect(html.indexOf('href="/fees/amazon"')).toBeLessThan(html.indexOf('href="/fees/ebay"'))
    expect(html).not.toMatch(FORBIDDEN)
  })
})

describe('news listing tags', () => {
  const now = Date.parse('2026-12-16T12:00:00Z')
  const feed = ['amazon', 'ebay', 'walmart']
  function article(partial: Partial<ClassifiedArticle> & Pick<ClassifiedArticle, 'id' | 'title'>): ClassifiedArticle {
    return {
      summary: '', fullContent: '', aiSummary: '', publishedAt: '2026-12-15T12:00:00Z', sourceName: 'Tamebay',
      sourceUrl: 'https://example.com/story', category: 'ecommerce', platforms: feed, relevant: true, relevanceScore: 50,
      isBreaking: false, audience: [], impactLevel: 'medium', impactDetail: '', actionItem: '', keyStat: null,
      rejectionReason: null, tier: 2, sourceType: 'industry', ...partial,
    }
  }

  it('shows marketplaces named in the story, not the stored feed list', () => {
    const tiktok = article({
      id: 'art_cgfpgl',
      title: 'TikTok Shop Account Health Rating update',
      summary: 'All TikTok Shop sellers need to know about the Account Health Rating change.',
      fullContent: 'Review your score in Seller Center and follow TikTok Shop policies.',
    })
    const toys = article({
      id: 'art_he7l2z',
      title: "Santa's workshop 2026 Toys Secrets Revealed",
      summary: 'OutdoorToys ranked the toys attracting the most searches.',
      fullContent: 'Collectable cards and social posts are driving wish lists.',
    })
    const amazon = article({
      id: 'art_about',
      title: 'Amazon opens a new grocery format',
      summary: 'Amazon said the format reaches more shoppers.',
      platforms: ['amazon'],
      sourceName: 'About Amazon',
    })
    const social = article({
      id: 'art_j96ogg',
      title: 'Google adds new Gemini options for price monitoring',
      summary: 'Google Pay checkout is part of the Gemini update.',
      fullContent: 'Follow us on LinkedIn, TikTok, X (formerly Twitter), Facebook and YouTube.',
      platforms: ['amazon', 'walmart', 'shopify'],
      sourceName: 'Digital Commerce 360',
    })

    expect(listingMarketplaces(tiktok).map(item => item.label)).toEqual(['TikTok Shop'])
    expect(listingMarketplaces(toys)).toEqual([])
    expect(listingMarketplaces(amazon).map(item => item.tag)).toEqual(['amazon'])
    expect(listingMarketplaces(social)).toEqual([])

    const { briefing } = buildOperatorBriefing([tiktok, toys], now)
    expect(briefing.signals.map(signal => signal.platforms)).toEqual([['TikTok Shop'], []])
  })
})
