import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import sitemap from '@/app/sitemap'
import nextConfig from '@/next.config.mjs'
import { ANALYSIS_ARTICLES } from '@/lib/analysis'
import {
  AMAZON_2027_IMPLIED_PRICE,
  AMAZON_EXAMPLE_100,
  AMAZON_EXAMPLE_50,
  AMAZON_RETURNS_APPAREL_EXAMPLE,
  AMAZON_RETURNS_APPAREL_SMALL_MIN,
  AMAZON_RETURNS_BULKY_BASE,
  AMAZON_RETURNS_BULKY_PER_LB,
  AMAZON_RETURNS_EXAMPLES,
  AMAZON_RETURNS_LONG_TIER_FLAT,
  AMAZON_RETURNS_MEDIUM_OVERSIZE_FLAT,
  AMAZON_RETURNS_XL_0_50_BASE,
  AMAZON_RETURNS_XL_0_50_PER_LB,
  AMAZON_RETURNS_XL_50_70_BASE,
  AMAZON_RETURNS_XL_50_70_PER_LB,
  AMAZON_INDIVIDUAL_PER_ITEM,
  AMAZON_PROFESSIONAL_MONTHLY,
  AMAZON_REFERRAL_MIN,
  AMAZON_REFERRAL_PCT,
  ANSWER_PAGES,
  ANSWER_PATHS,
  EBAY_FVF_PCT,
  EBAY_MOST_TAIL_PCT,
  EBAY_ORDER_EXAMPLES,
  EBAY_ORDER_FEE_SMALL,
  EBAY_ORDER_FEE_STANDARD,
  EBAY_SHIPPING_EXAMPLE,
  EBAY_TAKE_EXAMPLES,
  ETSY_EXAMPLES,
  ETSY_LISTING_FEE,
  ETSY_PROCESSING_FLAT,
  ETSY_PROCESSING_PCT,
  ETSY_SALE_EXAMPLES,
  ETSY_TRANSACTION_PCT,
  LIVE_ANALYSIS_SLUGS,
  EBAY_INSERTION_EXAMPLES,
  EBAY_INSERTION_FEE_BASIC,
  EBAY_INSERTION_FEE_NO_STORE,
  EBAY_INSERTION_FEE_STARTER,
  EBAY_INSERTION_FREE_ALLOWANCE,
  TRADING_CARD_EXAMPLES,
  TIKTOK_EXAMPLES,
  TIKTOK_JEWELRY_FIVE_PCT,
  TIKTOK_MOST_PCT,
  TIKTOK_PREOWNED_PCT,
  WALMART_SALE_EXAMPLES,
  WFS_EXAMPLES,
  WFS_STORAGE_AGED,
  WFS_STORAGE_OFF_PEAK,
  WFS_STORAGE_PEAK_ADD,
  analysisLinksFor,
  answerPath,
  answerTrackingSource,
  getAnswer,
  answerUpdatedOn,
  answersIndexUpdatedOn,
  answersIn,
  relatedAnswers,
  wfsStandardFulfillmentFee,
  wordCount,
} from '@/lib/answers'
import { newsletterSource } from '@/lib/newsletter-source'
import { getCategory, getMarketplace } from '@/lib/marketplace-fees'

// Vendor names are assembled so this file does not contain them as literals.
const VENDORS = [['kee', 'pa'], ['ever', 'bee'], ['jungle', ' scout'], ['helium', ' 10']].map(p => p.join(''))
const FORBIDDEN = new RegExp(`${VENDORS.join('|')}|\\bprobability\\b|\\bodds\\b|\\bsubscribers\\b|\\bpageviews\\b`, 'i')

const html = (el: unknown) => renderToStaticMarkup(el as ReactElement)
const params = (slug: string) => ({ params: Promise.resolve({ slug }) }) as never

describe('answer pages', () => {
  it('publishes the hub and fourteen question URLs', () => {
    expect(ANSWER_PAGES.map(p => p.slug)).toEqual([
      'etsy-offsite-ads-fee',
      'can-i-turn-off-etsy-offsite-ads',
      'amazon-fba-fees-2027',
      'how-much-does-amazon-take-from-a-sale',
      'ebay-fees-include-shipping-and-tax',
      'ebay-per-order-fee',
      'how-much-does-walmart-take-from-a-sale',
      'walmart-wfs-fees',
      'tiktok-shop-seller-fees',
      'how-much-does-etsy-take-from-a-sale',
      'ebay-trading-card-fees',
      'how-much-does-ebay-take-from-a-sale',
      'ebay-insertion-fee',
      'amazon-returns-processing-fee-2027',
    ])
    expect(ANSWER_PATHS).toEqual(['/answers', ...ANSWER_PAGES.map(p => answerPath(p.slug))])
  })

  it('keeps each direct answer between 40 and 60 words and descriptions within 160 characters', () => {
    for (const page of ANSWER_PAGES) {
      const words = wordCount(page.directAnswer)
      expect(words, page.slug).toBeGreaterThanOrEqual(40)
      expect(words, page.slug).toBeLessThanOrEqual(60)
      expect(page.description.length, page.slug).toBeLessThanOrEqual(160)
      expect(page.question.length, page.slug).toBeLessThanOrEqual(60)
    }
  })

  it('agrees with the fee table and the worked examples', () => {
    expect(getCategory('amazon', 'kitchen')).toMatchObject({ referralPct: AMAZON_REFERRAL_PCT, minFee: AMAZON_REFERRAL_MIN })
    expect(getMarketplace('amazon')!.accountFee).toMatchObject({ amount: AMAZON_PROFESSIONAL_MONTHLY, period: 'month' })
    expect(AMAZON_INDIVIDUAL_PER_ITEM).toBe(0.99)
    expect(getCategory('ebay', 'most-categories')!).toMatchObject({
      referralPct: EBAY_FVF_PCT,
      tierMode: 'marginal',
      tiers: [{ upTo: 7500, pct: EBAY_FVF_PCT }, { upTo: null, pct: EBAY_MOST_TAIL_PCT }],
    })
    expect(EBAY_MOST_TAIL_PCT).toBe(2.35)
    expect(EBAY_TAKE_EXAMPLES.at20).toMatchObject({ tax: 0, total: 20, percentage: 2.72, perOrder: 0.4, fees: 3.12 })
    expect(EBAY_TAKE_EXAMPLES.at100).toMatchObject({ tax: 0, total: 100, percentage: 13.6, perOrder: 0.4, fees: 14 })
    expect(getMarketplace('ebay')!.smallOrderFee).toEqual({ upTo: 10, amount: EBAY_ORDER_FEE_SMALL })
    expect(getMarketplace('ebay')!.perOrderFee).toBe(EBAY_ORDER_FEE_STANDARD)
    expect(getMarketplace('etsy')).toMatchObject({
      listingFee: ETSY_LISTING_FEE,
      paymentProcessingPct: ETSY_PROCESSING_PCT,
      paymentProcessingFlat: ETSY_PROCESSING_FLAT,
    })
    expect(ETSY_TRANSACTION_PCT).toBe(6.5)

    expect(ETSY_EXAMPLES.plain).toMatchObject({ total: 55, at15: { charged: 8.25 }, at12: { charged: 6.6 } })
    expect(ETSY_EXAMPLES.cap).toMatchObject({ total: 720, at15: { raw: 108, charged: 100, capped: true }, at12: { charged: 86.4, capped: false } })
    expect(ETSY_EXAMPLES.optOut).toMatchObject({ total: 44, at15: { charged: 6.6 }, at12: { charged: 5.28 } })

    expect(AMAZON_2027_IMPLIED_PRICE).toBe(23.75)
    expect(AMAZON_EXAMPLE_50).toMatchObject({ referral: 7.5, before: 3.74, fuel: 0.13, withFuel: 3.87, individual: 12.36, professionalOrder: 11.37, planPerHundred: 0.4, withPlanSpread: 11.77 })
    expect(AMAZON_EXAMPLE_100).toMatchObject({ referral: 15, before: 4, fuel: 0.14, withFuel: 4.14, individual: 20.13, professionalOrder: 19.14, planPerHundred: 0.4, withPlanSpread: 19.54 })

    expect(EBAY_SHIPPING_EXAMPLE.withExtras).toMatchObject({ tax: 2.76, total: 48.76, percentage: 6.63, perOrder: 0.4, fees: 7.03 })
    expect(EBAY_SHIPPING_EXAMPLE.itemOnly.fees).toBe(5.84)
    expect(EBAY_ORDER_EXAMPLES.at10).toMatchObject({ percentage: 1.36, perOrder: 0.3 })
    expect(EBAY_ORDER_EXAMPLES.justOver).toMatchObject({ percentage: 1.36, perOrder: 0.4 })
    expect(EBAY_ORDER_EXAMPLES.combined).toMatchObject({ percentage: 1.63, perOrder: 0.4 })
    expect(EBAY_ORDER_EXAMPLES.split).toMatchObject({ percentage: 0.82, perOrder: 0.3 })
    expect(EBAY_ORDER_EXAMPLES.athleticAt150).toBe(12)

    expect(getCategory('walmart', 'apparel-accessories')).toMatchObject({
      referralPct: 15,
      tierMode: 'whole',
      tiers: [{ upTo: 15, pct: 5 }, { upTo: 20, pct: 10 }, { upTo: null, pct: 15 }],
    })
    expect(WALMART_SALE_EXAMPLES.at12).toEqual({ total: 12, fee: 0.6 })
    expect(WALMART_SALE_EXAMPLES.at18).toEqual({ total: 18, fee: 1.8 })
    expect(WALMART_SALE_EXAMPLES.withShipping).toEqual({ total: 22, fee: 3.3 })

    expect(WFS_EXAMPLES.widget).toMatchObject({ billedPounds: 9, dimShown: 8.63, packShown: 8.88, fee: 7.75 })
    expect(WFS_EXAMPLES.widget.dimensional).toBeCloseTo(1200 / 139, 8)
    expect(wfsStandardFulfillmentFee(1)).toBe(3.45)
    expect(wfsStandardFulfillmentFee(2)).toBe(4.95)
    expect(wfsStandardFulfillmentFee(3)).toBe(5.45)
    expect(wfsStandardFulfillmentFee(4)).toBe(5.75)
    expect(wfsStandardFulfillmentFee(9)).toBe(7.75)
    expect(wfsStandardFulfillmentFee(20)).toBe(12.15)
    expect(wfsStandardFulfillmentFee(21)).toBe(15.55)
    expect(wfsStandardFulfillmentFee(30)).toBe(19.15)
    expect(wfsStandardFulfillmentFee(31)).toBe(14.55)
    expect(wfsStandardFulfillmentFee(50)).toBe(22.15)
    expect(wfsStandardFulfillmentFee(51)).toBe(17.55)
    expect(WFS_EXAMPLES.bulky).toEqual({ billedPounds: 231, poundsOver90: 141, fee: 267.8 })
    expect(WFS_EXAMPLES.storage).toMatchObject({
      cubicShown: 0.201,
      daily: 0.025,
      days90: 0.45,
      month: 0.15,
      peakRate: 2.25,
      peakMonth: 0.45,
      agedMonth: 0.45,
    })
    expect(WFS_STORAGE_OFF_PEAK + WFS_STORAGE_PEAK_ADD).toBe(WFS_STORAGE_AGED)

    expect(getCategory('tiktok-shop', 'home-supplies')!.referralPct).toBe(TIKTOK_MOST_PCT)
    expect(getCategory('tiktok-shop', 'jewelry-accessories')!.referralPct).toBe(6)
    expect(TIKTOK_JEWELRY_FIVE_PCT).toBe(5)
    expect(TIKTOK_PREOWNED_PCT).toBe(5)
    expect(TIKTOK_EXAMPLES.home).toMatchObject({ base: 46, fee: 2.76, rate: 6 })
    expect(TIKTOK_EXAMPLES.jewelry).toEqual({ base: 200, fee: 10 })
    expect(TIKTOK_EXAMPLES.collectibles).toEqual({ base: 12000, fee: 720 })
    expect(TIKTOK_EXAMPLES.preownedOnCollectiblesBase).toBe(600)
    const tiktok = ANSWER_PAGES.find(page => page.slug === 'tiktok-shop-seller-fees')!
    const tiktokCopy = [tiktok.directAnswer, tiktok.description, ...tiktok.examples.flatMap(example => [example.caption, ...example.lines.flatMap(row => [row.label, row.value, row.detail])])].join(' ')
    expect(tiktokCopy).not.toMatch(/\b8%/)

    expect(ETSY_SALE_EXAMPLES.plain).toEqual({ transactionBase: 44, processingBase: 44, transaction: 2.86, processing: 1.57, listing: 0.2, total: 4.63 })

    expect(getCategory('ebay', 'trading-cards')).toMatchObject({
      referralPct: 13.25,
      tierMode: 'marginal',
      tiers: [{ upTo: 7500, pct: 13.25 }, { upTo: null, pct: 2.35 }],
    })
    expect(getCategory('ebay', 'trading-cards-store')).toMatchObject({
      referralPct: 12.35,
      tierMode: 'marginal',
      tiers: [{ upTo: 2500, pct: 12.35 }, { upTo: null, pct: 2.35 }],
    })
    expect(TRADING_CARD_EXAMPLES.at20).toMatchObject({ perOrder: 0.4, noStore: 3.05, store: 2.87, saves: 0.18 })
    expect(TRADING_CARD_EXAMPLES.at100).toMatchObject({ perOrder: 0.4, noStore: 13.65, store: 12.75, saves: 0.9 })
    expect(TRADING_CARD_EXAMPLES.at10000).toMatchObject({ perOrder: 0.4, noStore: 1052.9, store: 485.4, saves: 567.5 })
    expect(TRADING_CARD_EXAMPLES.at10070).toMatchObject({ perOrder: 0.4, noStore: 1054.55 })
  })

  it('groups by marketplace and by job, and links 3 to 5 other answers', () => {
    expect(answersIn({ marketplace: 'etsy' }).map(p => p.slug)).toEqual(['etsy-offsite-ads-fee', 'can-i-turn-off-etsy-offsite-ads', 'how-much-does-etsy-take-from-a-sale'])
    expect(answersIn({ marketplace: 'amazon' }).map(p => p.slug)).toEqual(['amazon-fba-fees-2027', 'how-much-does-amazon-take-from-a-sale', 'amazon-returns-processing-fee-2027'])
    expect(answersIn({ marketplace: 'ebay' }).map(p => p.slug)).toEqual(['ebay-fees-include-shipping-and-tax', 'ebay-per-order-fee', 'ebay-trading-card-fees', 'how-much-does-ebay-take-from-a-sale', 'ebay-insertion-fee'])
    expect(answersIn({ marketplace: 'walmart' }).map(p => p.slug)).toEqual(['how-much-does-walmart-take-from-a-sale', 'walmart-wfs-fees'])
    expect(answersIn({ marketplace: 'tiktok-shop' }).map(p => p.slug)).toEqual(['tiktok-shop-seller-fees'])
    expect(answersIn({ job: 'ads' }).length).toBe(2)
    expect(answersIn({ job: 'storage' }).map(p => p.slug)).toEqual(['amazon-fba-fees-2027', 'walmart-wfs-fees'])
    expect(answersIn({ job: 'fees' }).map(p => p.slug)).toEqual([
      'amazon-fba-fees-2027',
      'how-much-does-amazon-take-from-a-sale',
      'ebay-fees-include-shipping-and-tax',
      'ebay-per-order-fee',
      'how-much-does-walmart-take-from-a-sale',
      'walmart-wfs-fees',
      'tiktok-shop-seller-fees',
      'how-much-does-etsy-take-from-a-sale',
      'ebay-trading-card-fees',
      'how-much-does-ebay-take-from-a-sale',
      'ebay-insertion-fee',
      'amazon-returns-processing-fee-2027',
    ])
    for (const page of ANSWER_PAGES) {
      const related = relatedAnswers(page.slug)
      expect(related.length, page.slug).toBeGreaterThanOrEqual(3)
      expect(related.length, page.slug).toBeLessThanOrEqual(5)
      expect(related.some(item => item.slug === page.slug)).toBe(false)
    }
  })

  it('links only analysis articles that exist in this build and were live on marketplacebeta.com', () => {
    const live = new Set<string>(LIVE_ANALYSIS_SLUGS)
    for (const page of ANSWER_PAGES) {
      const links = analysisLinksFor(page)
      expect(links.length, page.slug).toBe(page.analysisSlugs.length)
      for (const link of links) {
        const slug = link.href.replace('/intelligence/analysis/', '')
        expect(live.has(slug), slug).toBe(true)
        expect(ANALYSIS_ARTICLES.some(article => article.slug === slug), slug).toBe(true)
      }
    }
    expect(analysisLinksFor(ANSWER_PAGES.find(page => page.slug === 'walmart-wfs-fees')!)).toEqual([])
  })

  it('uses an allowlisted answers_<slug> key for the Daily Brief signup', () => {
    expect(newsletterSource('?source=answers_index')).toBe('newsletter_answers_index')
    for (const page of ANSWER_PAGES) {
      const key = answerTrackingSource(page.slug)
      expect(key).toBe(`answers_${page.slug}`)
      expect(newsletterSource(`?source=${key}`)).toBe(`newsletter_${key}`)
    }
    expect(newsletterSource('?source=answers_')).toBe('newsletter_page')
    expect(newsletterSource('?source=answers_bad-')).toBe('newsletter_page')
  })

  it('renders the question, the direct answer, a hypothetical example, and the signup key', async () => {
    const { default: Page } = await import('@/app/answers/[slug]/page')
    const { generateMetadata } = await import('@/app/answers/[slug]/page')
    for (const page of ANSWER_PAGES) {
      const out = html(await Page(params(page.slug)))
      const visible = out.replace(/&#x27;/g, "'")
      expect(visible, page.slug).toContain(`>${page.question}<`)
      expect(visible, page.slug).toContain(page.directAnswer)
      expect(out, page.slug).toContain('Hypothetical worked example')
      expect(out, page.slug).toContain('What to check this week')
      expect(out, page.slug).toContain(`href="/newsletter?source=answers_${page.slug}#subscribe"`)
      expect(out, page.slug).toContain('"@type":"FAQPage"')
      expect(out, page.slug).toContain('"@type":"BreadcrumbList"')
      expect(out, page.slug).not.toMatch(FORBIDDEN)
      const meta = await generateMetadata(params(page.slug))
      expect(meta.title).toBe(page.question)
      expect(meta.description).toBe(page.description)
      expect(meta.alternates?.canonical).toBe(`https://marketplacebeta.com/answers/${page.slug}`)
      expect(meta.openGraph).toMatchObject({ title: page.question, description: page.description, url: `https://marketplacebeta.com/answers/${page.slug}` })
      const faq = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1].replace(/\\u003c/g, '<'))
      const blocks = Array.isArray(faq) ? faq : [faq]
      const faqPage = blocks.find((block: { '@type': string }) => block['@type'] === 'FAQPage')
      expect(faqPage.mainEntity[0].name).toBe(page.question)
      expect(faqPage.mainEntity[0].acceptedAnswer.text).toBe(page.directAnswer)
    }
  })

  it('renders the hub grouped both ways and lists every answer URL in the sitemap once', async () => {
    const { default: Hub } = await import('@/app/answers/page')
    const out = html(createElement(Hub))
    expect(out).toContain('By marketplace')
    expect(out).toContain('By job')
    expect(out).toContain('Storage &amp; inventory')
    expect(out).toContain('href="/newsletter?source=answers_index#subscribe"')
    for (const page of ANSWER_PAGES) expect(out).toContain(page.directAnswer)
    expect(out).not.toMatch(FORBIDDEN)

    const entries = await sitemap()
    const urls = entries.map(entry => entry.url)
    for (const path of ANSWER_PATHS) {
      const url = `https://marketplacebeta.com${path}`
      expect(urls.filter(item => item === url)).toEqual([url])
    }
  })

  it('sets each answer sitemap lastmod from that page’s own updated date', async () => {
    const entries = await sitemap()
    const lastmod = (path: string) => {
      const entry = entries.find(item => item.url === `https://marketplacebeta.com${path}`)
      expect(entry?.lastModified).toBeInstanceOf(Date)
      return (entry!.lastModified as Date).toISOString().slice(0, 10)
    }
    for (const page of ANSWER_PAGES) {
      expect(lastmod(answerPath(page.slug)), page.slug).toBe(answerUpdatedOn(page))
    }
    expect(lastmod('/answers')).toBe(answersIndexUpdatedOn())
    for (const slug of [
      'how-much-does-walmart-take-from-a-sale',
      'walmart-wfs-fees',
      'how-much-does-etsy-take-from-a-sale',
    ]) {
      expect(answerUpdatedOn(ANSWER_PAGES.find(page => page.slug === slug)!)).toBe('2026-11-20')
      expect(lastmod(answerPath(slug))).toBe('2026-11-20')
    }
    expect(answerUpdatedOn(ANSWER_PAGES.find(page => page.slug === 'tiktok-shop-seller-fees')!)).toBe('2026-12-07')
    expect(lastmod('/answers/tiktok-shop-seller-fees')).toBe('2026-12-07')
    expect(lastmod('/answers/etsy-offsite-ads-fee')).toBe('2026-11-19')
    expect(lastmod('/answers/how-much-does-amazon-take-from-a-sale')).toBe('2026-11-19')
    expect(answerUpdatedOn(ANSWER_PAGES.find(page => page.slug === 'ebay-trading-card-fees')!)).toBe('2026-11-25')
    expect(lastmod('/answers/ebay-trading-card-fees')).toBe('2026-11-25')
    expect(answerUpdatedOn(ANSWER_PAGES.find(page => page.slug === 'how-much-does-ebay-take-from-a-sale')!)).toBe('2026-12-11')
    expect(lastmod('/answers/how-much-does-ebay-take-from-a-sale')).toBe('2026-12-11')
    expect(answerUpdatedOn(ANSWER_PAGES.find(page => page.slug === 'ebay-insertion-fee')!)).toBe('2026-12-17')
    expect(lastmod('/answers/ebay-insertion-fee')).toBe('2026-12-17')
    expect(answerUpdatedOn(ANSWER_PAGES.find(page => page.slug === 'amazon-returns-processing-fee-2027')!)).toBe('2026-12-16')
    expect(lastmod('/answers/amazon-returns-processing-fee-2027')).toBe('2026-12-16')
    expect(answersIndexUpdatedOn()).toBe('2026-12-17')
    expect(lastmod('/answers')).toBe('2026-12-17')
  })

  it('links the eBay sale answer to the fee table, the other eBay answers, and the worked dollars', async () => {
    const page = ANSWER_PAGES.find(item => item.slug === 'how-much-does-ebay-take-from-a-sale')!
    expect(page.question.length).toBeLessThanOrEqual(60)
    expect(page.description.length).toBeLessThanOrEqual(155)
    expect(wordCount(page.directAnswer)).toBeGreaterThanOrEqual(40)
    expect(wordCount(page.directAnswer)).toBeLessThanOrEqual(60)
    expect(relatedAnswers(page.slug).map(item => item.slug)).toEqual(expect.arrayContaining([
      'ebay-fees-include-shipping-and-tax',
      'ebay-per-order-fee',
      'ebay-trading-card-fees',
    ]))
    const { default: Page } = await import('@/app/answers/[slug]/page')
    const { generateMetadata } = await import('@/app/answers/[slug]/page')
    const out = html(await Page(params(page.slug)))
    for (const href of [
      '/fees/ebay',
      '/fees/ebay/most-categories',
      '/answers/ebay-fees-include-shipping-and-tax',
      '/answers/ebay-per-order-fee',
      '/answers/ebay-trading-card-fees',
      '/newsletter?source=answers_how-much-does-ebay-take-from-a-sale#subscribe',
    ]) {
      expect(out).toContain(`href="${href}"`)
    }
    expect(out).toContain('$2.72')
    expect(out).toContain('$3.12')
    expect(out).toContain('$13.60')
    expect(out).toContain('$14.00')
    expect(out).toContain('13.6%')
    expect(out).toContain('2.35%')
    const meta = await generateMetadata(params(page.slug))
    expect(meta.title).toBe(page.question)
    expect(String(meta.title).length).toBeLessThanOrEqual(60)
    expect(meta.description).toBe(page.description)
    expect(String(meta.description).length).toBeLessThanOrEqual(155)
    expect(meta.alternates?.canonical).toBe('https://marketplacebeta.com/answers/how-much-does-ebay-take-from-a-sale')
    expect(String(meta.alternates?.canonical)).not.toContain('://www.')
  })

  it('links the trading card fee pages, the eBay fee table, and the published analysis', async () => {
    const { default: Page } = await import('@/app/answers/[slug]/page')
    const out = html(await Page(params('ebay-trading-card-fees')))
    for (const href of [
      '/fees/ebay/trading-cards',
      '/fees/ebay/trading-cards-store',
      '/fees/ebay',
      '/holiday-2026',
      '/intelligence/analysis/ebay-trading-card-fees-2026-store-break-even',
      '/newsletter?source=answers_ebay-trading-card-fees#subscribe',
    ]) {
      expect(out).toContain(`href="${href}"`)
    }
    expect(out).toContain('$3.05')
    expect(out).toContain('$2.87')
    expect(out).toContain('$13.65')
    expect(out).toContain('$12.75')
    expect(out).toContain('$1,052.90')
    expect(out).toContain('$485.40')
    expect(out).toContain('$567.50')
    expect(out).toContain('$1,054.55')
    expect(out).not.toContain('$487.05')
    expect(out).not.toContain('$1,054.15')
    expect(out).toContain('"item":"https://marketplacebeta.com/answers/ebay-trading-card-fees"')
    expect(out).not.toContain('/answers/ebay_trading_cards')

    const { generateMetadata } = await import('@/app/answers/[slug]/page')
    const meta = await generateMetadata(params('ebay-trading-card-fees'))
    expect(meta.alternates?.canonical).toBe('https://marketplacebeta.com/answers/ebay-trading-card-fees')
    expect(meta.openGraph).toMatchObject({ url: 'https://marketplacebeta.com/answers/ebay-trading-card-fees' })
  })

  it('keeps every answer slug hyphenated and permanently redirects the old trading-card URL', async () => {
    for (const page of ANSWER_PAGES) {
      expect(page.slug, page.slug).not.toContain('_')
      expect(page.slug, page.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
    expect(getAnswer('ebay-trading-card-fees')?.question).toBe("What are eBay's trading card fees?")
    expect(getAnswer('ebay_trading_cards')).toBeUndefined()
    expect(answerPath('ebay-trading-card-fees')).toBe('/answers/ebay-trading-card-fees')
    expect(answerTrackingSource('ebay-trading-card-fees')).toBe('answers_ebay-trading-card-fees')

    const redirects = await nextConfig.redirects!()
    const redirect = redirects.find(item => item.source === '/answers/ebay_trading_cards')
    expect(redirect).toEqual({
      source: '/answers/ebay_trading_cards',
      destination: '/answers/ebay-trading-card-fees',
      permanent: true,
    })
    // No query on the destination, so Next.js forwards the request search string (?source=).
    expect(redirect!.destination).not.toContain('?')

    const urls = (await sitemap()).map(entry => entry.url)
    expect(urls.filter(url => url === 'https://marketplacebeta.com/answers/ebay-trading-card-fees')).toEqual([
      'https://marketplacebeta.com/answers/ebay-trading-card-fees',
    ])
    expect(urls).not.toContain('https://marketplacebeta.com/answers/ebay_trading_cards')
  })

  it('answers the eBay insertion fee from the published analysis', async () => {
    const page = ANSWER_PAGES.find(item => item.slug === 'ebay-insertion-fee')!
    expect(page.question).toBe('What is the eBay insertion fee?')
    expect(page.question.length).toBeLessThanOrEqual(60)
    expect(page.description.length).toBeLessThanOrEqual(160)
    expect(wordCount(page.directAnswer)).toBeGreaterThanOrEqual(40)
    expect(wordCount(page.directAnswer)).toBeLessThanOrEqual(60)
    expect(page.directAnswer).toContain('250')
    expect(page.directAnswer).toContain('$0.35')
    expect(page.faqs?.length).toBeGreaterThanOrEqual(3)
    expect(page.faqs?.length).toBeLessThanOrEqual(5)
    expect(EBAY_INSERTION_FREE_ALLOWANCE).toBe(250)
    expect(EBAY_INSERTION_FEE_NO_STORE).toBe(0.35)
    expect(EBAY_INSERTION_FEE_STARTER).toBe(0.3)
    expect(EBAY_INSERTION_FEE_BASIC).toBe(0.25)
    expect(EBAY_INSERTION_EXAMPLES.renewals).toMatchObject({ events: 300, allowance: 250, over: 50, fee: 17.5 })
    expect(EBAY_INSERTION_EXAMPLES.mixed).toMatchObject({ events: 260, allowance: 250, over: 10, fee: 3.5 })
    expect(EBAY_INSERTION_EXAMPLES.at400.noStore.fee).toBe(52.5)
    expect(EBAY_INSERTION_EXAMPLES.at400.starter.fee).toBe(45)
    expect(EBAY_INSERTION_EXAMPLES.at400.basic).toMatchObject({ events: 400, over: 0, fee: 0 })
    expect(EBAY_INSERTION_EXAMPLES.stale).toEqual({ renewals: 100, month: 35, year: 420 })
    expect(page.analysisSlugs).toEqual(['ebay-insertion-fee-250-listings-2026'])
    expect(LIVE_ANALYSIS_SLUGS).toContain('ebay-insertion-fee-250-listings-2026')

    const { default: Page } = await import('@/app/answers/[slug]/page')
    const { generateMetadata } = await import('@/app/answers/[slug]/page')
    const out = html(await Page(params(page.slug)))
    for (const href of [
      '/fees/ebay',
      '/intelligence/analysis/ebay-insertion-fee-250-listings-2026',
      '/newsletter?source=answers_ebay-insertion-fee#subscribe',
    ]) {
      expect(out).toContain(`href="${href}"`)
    }
    expect(out).toContain('>$17.50<')
    expect(out).toContain('>$3.50<')
    expect(out).toContain('>$52.50<')
    expect(out).toContain('>$45.00<')
    const visible = out.replace(/&#x27;/g, "'").replace(/&amp;/g, '&')
    expect(visible).toContain('>FAQ<')
    for (const item of page.faqs!) {
      expect(visible).toContain(item.question)
      expect(visible).toContain(item.answer)
    }
    const meta = await generateMetadata(params(page.slug))
    expect(meta.title).toBe(page.question)
    expect(meta.description).toBe(page.description)
    expect(meta.alternates?.canonical).toBe('https://marketplacebeta.com/answers/ebay-insertion-fee')
    expect(String(meta.alternates?.canonical)).not.toContain('://www.')

    const blocks = [...out.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
      const parsed = JSON.parse(match[1].replace(/\\u003c/g, '<'))
      return Array.isArray(parsed) ? parsed : [parsed]
    })
    const faq = blocks.find((block: { '@type': string }) => block['@type'] === 'FAQPage')
    expect(faq.mainEntity).toHaveLength(1 + page.faqs!.length)
    expect(faq.mainEntity[0].name).toBe(page.question)
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe(page.directAnswer)
    expect(faq.mainEntity.slice(1)).toEqual(page.faqs!.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })))
    const crumb = blocks.find((block: { '@type': string }) => block['@type'] === 'BreadcrumbList')
    expect(crumb.itemListElement[2]).toEqual({
      '@type': 'ListItem',
      position: 3,
      name: page.question,
      item: 'https://marketplacebeta.com/answers/ebay-insertion-fee',
    })
  })

  it('answers the Amazon returns processing fee from the published analysis', async () => {
    const page = ANSWER_PAGES.find(item => item.slug === 'amazon-returns-processing-fee-2027')!
    expect(page.question).toBe('What is the Amazon returns processing fee in 2027?')
    expect(page.question.length).toBeLessThanOrEqual(60)
    expect(page.description.length).toBeLessThanOrEqual(160)
    expect(wordCount(page.directAnswer)).toBeGreaterThanOrEqual(40)
    expect(wordCount(page.directAnswer)).toBeLessThanOrEqual(60)
    expect(page.directAnswer).toContain('January 15, 2027')
    expect(page.directAnswer).toContain('February 1, 2027')
    expect(page.directAnswer).toContain('$26.33')
    expect(page.directAnswer).toContain('$52.45')
    expect(page.faqs?.length).toBeGreaterThanOrEqual(3)
    expect(page.faqs?.length).toBeLessThanOrEqual(5)
    expect(AMAZON_RETURNS_XL_0_50_BASE).toBe(26.33)
    expect(AMAZON_RETURNS_XL_0_50_PER_LB).toBe(0.38)
    expect(AMAZON_RETURNS_MEDIUM_OVERSIZE_FLAT).toBe(40.12)
    expect(AMAZON_RETURNS_LONG_TIER_FLAT).toBe(52.45)
    expect(AMAZON_RETURNS_XL_50_70_BASE).toBe(40.12)
    expect(AMAZON_RETURNS_XL_50_70_PER_LB).toBe(0.75)
    expect(AMAZON_RETURNS_APPAREL_SMALL_MIN).toBe(1.65)
    expect(AMAZON_RETURNS_APPAREL_EXAMPLE).toBe(2.19)
    expect(AMAZON_RETURNS_BULKY_BASE).toBe(6.74)
    expect(AMAZON_RETURNS_BULKY_PER_LB).toBe(0.32)
    expect(AMAZON_RETURNS_EXAMPLES.at20).toEqual({ current: 33.55, next: 33.55, change: 0 })
    expect(AMAZON_RETURNS_EXAMPLES.at30).toEqual({ current: 37.35, next: 40.12, change: 2.77 })
    expect(AMAZON_RETURNS_EXAMPLES.at45).toEqual({ current: 43.05, next: 40.12, change: -2.93 })
    expect(AMAZON_RETURNS_EXAMPLES.at40).toEqual({ current: 41.15, next: 52.45, change: 11.3 })
    expect(AMAZON_RETURNS_EXAMPLES.at25).toEqual({ current: 35.45, next: 52.45, change: 17 })
    expect(AMAZON_RETURNS_EXAMPLES.at60).toEqual({ current: 46.87, next: 46.87, change: 0 })
    expect(AMAZON_RETURNS_EXAMPLES.at1).toEqual({ current: 26.33, next: 52.45, change: 26.12 })
    expect(AMAZON_RETURNS_EXAMPLES.at50).toEqual({ current: 44.95, next: 52.45, change: 7.5 })
    expect(page.analysisSlugs).toEqual(['amazon-returns-processing-fee-2027-size-tiers'])
    expect(LIVE_ANALYSIS_SLUGS).toContain('amazon-returns-processing-fee-2027-size-tiers')
    expect(page.feeLinks.map(link => link.href)).toEqual([
      '/fees/amazon',
      '/answers/amazon-fba-fees-2027',
      '/fees/amazon/holiday-peak-2026',
    ])
    const fba = ANSWER_PAGES.find(item => item.slug === 'amazon-fba-fees-2027')!
    expect(fba.feeLinks.map(link => link.href)).toContain('/answers/amazon-returns-processing-fee-2027')
    expect(relatedAnswers(page.slug).map(item => item.slug)).toContain('amazon-fba-fees-2027')
    expect(relatedAnswers('amazon-fba-fees-2027').map(item => item.slug)).toContain(page.slug)

    const { default: Page } = await import('@/app/answers/[slug]/page')
    const { generateMetadata } = await import('@/app/answers/[slug]/page')
    const out = html(await Page(params(page.slug)))
    for (const href of [
      '/fees/amazon',
      '/answers/amazon-fba-fees-2027',
      '/fees/amazon/holiday-peak-2026',
      '/intelligence/analysis/amazon-returns-processing-fee-2027-size-tiers',
      '/newsletter?source=answers_amazon-returns-processing-fee-2027#subscribe',
    ]) {
      expect(out).toContain(`href="${href}"`)
    }
    expect(out).toContain('+$11.30')
    expect(out).toContain('+$17.00')
    expect(out).toContain('+$2.77')
    expect(out).toContain('-$2.93')
    expect(out).toContain('+$26.12')
    expect(out).toContain('+$7.50')
    expect(out).toContain('$33.55')
    expect(out).toContain('$46.87')
    expect(out).toContain('$2.19')
    expect(out).toContain('2.9%')
    expect(out).toContain('8.1%')
    expect(out).toContain('12.8%')
    const visible = out.replace(/&#x27;/g, "'").replace(/&amp;/g, '&')
    expect(visible).toContain('>FAQ<')
    for (const item of page.faqs!) {
      expect(visible).toContain(item.question)
      expect(visible).toContain(item.answer)
    }
    const meta = await generateMetadata(params(page.slug))
    expect(meta.title).toBe(page.question)
    expect(meta.description).toBe(page.description)
    expect(meta.alternates?.canonical).toBe('https://marketplacebeta.com/answers/amazon-returns-processing-fee-2027')
    expect(String(meta.alternates?.canonical)).not.toContain('://www.')

    const blocks = [...out.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
      const parsed = JSON.parse(match[1].replace(/\\u003c/g, '<'))
      return Array.isArray(parsed) ? parsed : [parsed]
    })
    const faq = blocks.find((block: { '@type': string }) => block['@type'] === 'FAQPage')
    expect(faq.mainEntity).toHaveLength(1 + page.faqs!.length)
    expect(faq.mainEntity[0].name).toBe(page.question)
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe(page.directAnswer)
    expect(faq.mainEntity.slice(1)).toEqual(page.faqs!.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })))
    const crumb = blocks.find((block: { '@type': string }) => block['@type'] === 'BreadcrumbList')
    expect(crumb.itemListElement[2]).toEqual({
      '@type': 'ListItem',
      position: 3,
      name: page.question,
      item: 'https://marketplacebeta.com/answers/amazon-returns-processing-fee-2027',
    })
    expect(out).not.toMatch(/threecolts|marginpro|marketplace pulse|cedcommerce|keepa|everbee|supabase/i)
    expect(out).not.toMatch(/\bprobability\b|\bodds\b/i)
    expect(out).not.toMatch(/not individually human-reviewed/i)
  })
})

describe('answer page structured data', () => {
  const decode = (value: string) => value
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&')

  const ldBlocks = (markup: string) => [...markup.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
    const parsed = JSON.parse(match[1].replace(/\\u003c/g, '<'))
    return Array.isArray(parsed) ? parsed : [parsed]
  })

  it('renders FAQPage and a Home > Answers > page breadcrumb whose answer text is the visible answer', async () => {
    const { default: Page } = await import('@/app/answers/[slug]/page')
    const page = ANSWER_PAGES.find(item => item.slug === 'ebay-per-order-fee')!
    const out = html(await Page(params(page.slug)))
    const blocks = ldBlocks(out)
    const faq = blocks.find((block: { '@type': string }) => block['@type'] === 'FAQPage')
    const crumb = blocks.find((block: { '@type': string }) => block['@type'] === 'BreadcrumbList')
    const url = `https://marketplacebeta.com/answers/${page.slug}`
    const visible = decode(out.match(/<p id="answer"[^>]*>([\s\S]*?)<\/p>/)![1])

    expect(faq.mainEntity).toHaveLength(1)
    expect(faq.mainEntity[0].name).toBe(page.question)
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe(page.directAnswer)
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe(visible)
    expect(crumb.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://marketplacebeta.com' },
      { '@type': 'ListItem', position: 2, name: 'Answers', item: 'https://marketplacebeta.com/answers' },
      { '@type': 'ListItem', position: 3, name: page.question, item: url },
    ])
    expect(out).toContain('href="/"')
    expect(out).toContain('>Answers</a>')
    for (const script of out.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      expect(script[1]).not.toMatch(/</)
    }
    expect(JSON.stringify(blocks)).not.toMatch(FORBIDDEN)
  })

  it('emits the same FAQ and breadcrumb fields for every published answer', async () => {
    const { default: Page } = await import('@/app/answers/[slug]/page')
    for (const page of ANSWER_PAGES) {
      const out = html(await Page(params(page.slug)))
      const blocks = ldBlocks(out)
      const faq = blocks.find((block: { '@type': string }) => block['@type'] === 'FAQPage')
      const crumb = blocks.find((block: { '@type': string }) => block['@type'] === 'BreadcrumbList')
      const url = `https://marketplacebeta.com/answers/${page.slug}`
      const visible = decode(out.match(/<p id="answer"[^>]*>([\s\S]*?)<\/p>/)![1])
      expect(faq.mainEntity[0].name, page.slug).toBe(page.question)
      expect(faq.mainEntity[0].acceptedAnswer.text, page.slug).toBe(visible)
      expect(crumb.itemListElement, page.slug).toEqual([
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://marketplacebeta.com' },
        { '@type': 'ListItem', position: 2, name: 'Answers', item: 'https://marketplacebeta.com/answers' },
        { '@type': 'ListItem', position: 3, name: page.question, item: url },
      ])
      expect(url.startsWith('https://marketplacebeta.com/'), page.slug).toBe(true)
      expect(url, page.slug).not.toContain('://www.')
    }
  })
})
