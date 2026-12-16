import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { NewsFeesAndAnalysis } from '@/components/news-fees-and-analysis'
import { MARKETPLACES } from '@/lib/marketplace-fees'
import { marketplacesMentioned, newsFeeLinks, newsStoredPlatforms } from '@/lib/news-marketplaces'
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
