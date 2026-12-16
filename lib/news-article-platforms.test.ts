import { createElement } from 'react'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import sitemap from '@/app/sitemap'
import { NewsArticleFollowOn } from '@/components/news-article-follow-on'
import { displayPlatformsForNews, relatedAnalysisForNews } from '@/lib/news-article-seo'

const FEED_TAMEBAY = ['amazon', 'ebay', 'walmart']
const FEED_MODERN_RETAIL = ['amazon', 'walmart', 'target', 'shopify']
const FEED_DC360 = ['amazon', 'walmart', 'shopify', 'general']

/** Live /news/art_cgfpgl text. Stored tags were the Tamebay feed list. */
const TIKTOK_HEALTH = {
  title: 'TikTok Shop Account Health Rating update',
  summary: 'News from Social United today that all TikTok Shop sellers need to be aware of – starting on the 17th of December 2026, TikTok are updating how certain policy violations affect your Account Health Rating (AHR).',
  fullContent: 'Once it takes effect for your account, it will only apply to new violations going forward. Review your score, tier, and violation details in Seller Center so you can spot issues early. Continue following TikTok Shop policies.',
  platforms: FEED_TAMEBAY,
}

/** Live /news/art_he7l2z. Toy search trends. No marketplace is named. */
const TOY_WISHLIST = {
  title: "Santa's workshop 2026 Toys Secrets Revealed",
  summary: 'Experts at leading outdoor toys manufacturer and retailer OutdoorToys have revealed the toys attracting the most searches ahead of Christmas.',
  fullContent: 'The Pokémon TCG 30th Celebration Elite Trainer Box has seen searches rise, pointing to collectable cards. Interest grows when a toy starts trending on social media.',
  platforms: FEED_TAMEBAY,
}

/** Live /news/art_v4uwce. Walmart is named once. Amazon and eBay are not. */
const META_MUSE = {
  title: "Meta's Muse is only the beginning of AI agents in retail",
  summary: "Meta's Muse may be one of the first AI agents to launch, but it won't be the last.",
  fullContent: 'Meta has launched its Muse shopping agent in the UK. In the US, Walmart opened its Black Friday deals to Muse. The platform connects brands to hundreds of marketplaces.',
  platforms: FEED_TAMEBAY,
}

/** Live /news/art_gkrrbf. The stored list is Modern Retail's feed, shown three at a time. */
const BAG_BRAND = {
  title: 'Brands Briefing: This bag brand has a 5X growth plan — and it’s betting on loyalty to get there',
  summary: 'British bag brand Stubble and Co is banking on product expansions and word of mouth to quintuple its growth abroad.',
  fullContent: 'British bag brand Stubble and Co is banking on product expansions and word of mouth to quintuple its growth abroad.',
  platforms: FEED_MODERN_RETAIL,
}

/** Live /news/art_j96ogg. The footer names TikTok the social network, not TikTok Shop. */
const GEMINI_SHOPPING = {
  title: 'Google adds new Gemini options for price monitoring and calls to merchants',
  summary: 'Google launched a new version of its Gemini app that will bring new capabilities to users with shopping-oriented requests, including agentic price monitoring and Google Pay checkout.',
  fullContent: 'Checkout will soon be powered by the Universal Commerce Protocol. Follow us on LinkedIn, TikTok, X (formerly Twitter), Facebook and YouTube.',
  platforms: FEED_DC360,
}

function slugs(platforms: readonly string[]) {
  return relatedAnalysisForNews(platforms).map(article => article.slug)
}

function followOn(platforms: readonly string[]) {
  return renderToStaticMarkup(createElement(NewsArticleFollowOn, { platforms }))
}

describe('display platforms from the article text', () => {  it('tags the TikTok Shop account-health story as tiktok, not the Tamebay feed', () => {
    expect(displayPlatformsForNews(TIKTOK_HEALTH)).toEqual(['tiktok'])
    const before = slugs(FEED_TAMEBAY)
    const after = slugs(displayPlatformsForNews(TIKTOK_HEALTH))
    expect(before).toEqual([
      'amazon-awd-capacity-limits-jan-7-2027',
      'ebay-trading-card-fees-2026-store-break-even',
      'walmart-customer-favorites-incentive-ends-jan-31-2027',
    ])
    expect(after).toEqual([
      'tiktok-shop-high-value-referral-fee-2-9-percent-ends-dec-31-2026',
      'tiktok-shop-live-auction-referral-fee-ends-dec-31-2026',
      'tiktok-shop-vs-etsy-fees-2026-20-50-100',
    ])
    expect(after).not.toEqual(before)

    const html = followOn(displayPlatformsForNews(TIKTOK_HEALTH))
    expect(html).toContain('id="related-analysis"')
    expect(html).toContain('MarketplaceBeta analysis for this marketplace.')
    expect(html).toContain('/intelligence/analysis/tiktok-shop-high-value-referral-fee-2-9-percent-ends-dec-31-2026')
    expect(html).not.toContain('amazon-awd-capacity-limits-jan-7-2027')
    expect(html).not.toContain('ebay-trading-card-fees-2026-store-break-even')
    expect(html).not.toContain('walmart-customer-favorites-incentive-ends-jan-31-2027')
  })

  it('drops feed tags when the toy story and the bag story name no marketplace', () => {
    expect(displayPlatformsForNews(TOY_WISHLIST)).toEqual([])
    expect(displayPlatformsForNews(BAG_BRAND)).toEqual([])
    for (const article of [TOY_WISHLIST, BAG_BRAND]) {
      const html = followOn(displayPlatformsForNews(article))
      expect(html).not.toContain('id="related-analysis"')
      expect(html).toContain('href="/newsletter?source=campaign_cta_news#subscribe"')
    }
  })

  it('keeps Walmart on the Muse story and drops Amazon and eBay', () => {
    expect(displayPlatformsForNews(META_MUSE)).toEqual(['walmart'])
    expect(slugs(displayPlatformsForNews(META_MUSE))).toEqual([
      'walmart-customer-favorites-incentive-ends-jan-31-2027',
      'foreign-importer-of-record-ctpat-jan-5-2027',
      'fba-wfs-unsellable-returns-remove-or-dispose-2026',
    ])
    const html = followOn(displayPlatformsForNews(META_MUSE))
    expect(html).toContain('/intelligence/analysis/walmart-customer-favorites-incentive-ends-jan-31-2027')
    expect(html).not.toContain('amazon-awd-capacity-limits-jan-7-2027')
    expect(html).not.toContain('ebay-trading-card-fees-2026-store-break-even')
  })

  it('does not treat a social TikTok follow or a bare URL as a marketplace', () => {
    expect(displayPlatformsForNews(GEMINI_SHOPPING)).toEqual([])
    expect(followOn(displayPlatformsForNews(GEMINI_SHOPPING))).not.toContain('id="related-analysis"')
    expect(displayPlatformsForNews({
      title: 'Holiday toy rankings',
      fullContent: 'The chart is posted at https://www.amazon.com/toys and nowhere else.',
      platforms: FEED_TAMEBAY,
    })).toEqual([])
  })

  it('keeps About Amazon, Shopify Changelog, Seller Central, and freight labels that already match', () => {
    expect(displayPlatformsForNews({
      title: 'Amazon opens a new grocery format in the Midwest',
      summary: 'Amazon said the format reaches more shoppers this spring.',
      platforms: ['amazon'],
    })).toEqual(['amazon'])

    expect(displayPlatformsForNews({
      title: 'Fee preview moves into Seller Central',
      summary: 'The referral fee preview is now on the payments page.',
      platforms: ['amazon'],
    })).toEqual(['amazon'])

    expect(displayPlatformsForNews({
      title: 'Shopify Changelog',
      summary: 'Checkout extensibility adds a new target for the purchase flow.',
      platforms: ['shopify'],
    })).toEqual(['shopify'])
    expect(followOn(['shopify'])).not.toContain('id="related-analysis"')

    expect(displayPlatformsForNews({
      title: 'Transpacific contract rates rise again',
      summary: 'Shippers are renegotiating target delivery windows for the next tender.',
      platforms: ['general'],
    })).toEqual(['general'])
    expect(slugs(['general'])).toEqual([])

    expect(displayPlatformsForNews({
      title: 'Cross-border parcel capacity stays tight',
      platforms: ['multi_platform'],
    })).toEqual(['multi_platform'])
  })

  it('does not invent Target from ordinary uses of the word, and does tag Target Plus', () => {
    expect(displayPlatformsForNews({
      title: 'How to target the right repeat buyer',
      summary: 'The target audience is marketplace sellers, not a store banner.',
      platforms: FEED_MODERN_RETAIL,
    })).toEqual([])
    expect(displayPlatformsForNews({
      title: 'Target Plus opens the next brand cohort',
      platforms: ['target'],
    })).toEqual(['target'])
  })

  it('orders marketplaces by first mention and ignores Amazon Web Services', () => {
    expect(displayPlatformsForNews({
      title: 'Walmart Connect sellers compare notes with Amazon ads',
      platforms: ['general'],
    })).toEqual(['walmart', 'amazon'])
    expect(displayPlatformsForNews({
      title: 'Amazon Web Services cuts GPU prices',
      platforms: ['amazon'],
    })).toEqual([])
  })

  it('does not keep a feed-bucket general tag beside unsupported marketplace tags', () => {
    expect(displayPlatformsForNews({
      title: 'A payments roundup with no named store',
      platforms: FEED_DC360,
    })).toEqual([])
  })

  it('wires the article page badges and related analysis to the derived list', () => {
    const page = readFileSync(new URL('../app/news/[id]/page.tsx', import.meta.url), 'utf8')
    expect(page).toContain('displayPlatformsForNews')
    expect(page).toContain('<NewsArticleFollowOn platforms={displayPlatforms} />')
    expect(page).not.toContain('article.platforms?.slice(0, 3)')
    expect(page).not.toContain('<NewsArticleFollowOn platforms={article.platforms} />')
  })
})

describe('sitemap', () => {
  it('does not list /news/art_ briefings', async () => {
    const urls = (await sitemap()).map(entry => entry.url)
    expect(urls.filter(url => url.includes('/news/art_'))).toEqual([])
  })
})
