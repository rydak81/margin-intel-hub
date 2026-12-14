import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ANALYSIS_ARTICLES, latestAnalysis, type AnalysisArticle } from '@/lib/analysis'
import { ANSWERS_PATH } from '@/lib/answers'
import { BRIEF_CTA_KEYS } from '@/lib/brief-cta'
import { getAllPairs } from '@/lib/fee-compare'
import { HOMEPAGE_LATEST_ANALYSIS_COUNT, homepageLatestAnalysis } from '@/lib/homepage-latest'
import {
  HOMEPAGE_COMPARE_LINK_COUNT,
  HOMEPAGE_FEE_HUB_SLUGS,
  HOMEPAGE_REFERENCE_ANALYSIS_COUNT,
  homepageReferences,
} from '@/lib/homepage-references'
import { getMarketplace } from '@/lib/marketplace-fees'
import { newsletterSource } from '@/lib/newsletter-source'
import { HomepageFeeReferences } from '@/components/homepage-fee-references'
import { HomepageLatestAnalysis } from '@/components/homepage-latest-analysis'

function article(partial: Pick<AnalysisArticle, 'slug' | 'publishedOn' | 'headline' | 'dek'> & Partial<Pick<AnalysisArticle, 'updatedOn' | 'takeaway'>>): AnalysisArticle {
  return {
    slug: partial.slug,
    seoTitle: partial.headline.slice(0, 40),
    metaDescription: partial.dek.slice(0, 80),
    headline: partial.headline,
    dek: partial.dek,
    publishedOn: partial.publishedOn,
    updatedOn: partial.updatedOn ?? partial.publishedOn,
    author: 'Test',
    readTime: '1 min',
    tags: [],
    takeaway: partial.takeaway ?? 'Takeaway that must not be used as the card summary.',
    forecastIds: [],
    newsletterSource: 'campaign_test',
    sections: [],
    sources: [],
  }
}

describe('homepage latest analysis selection', () => {
  const articles = [
    article({ slug: 'older', publishedOn: '2026-01-02', headline: 'Older piece', dek: 'Older summary.' }),
    article({ slug: 'tie-b', publishedOn: '2026-06-01', updatedOn: '2026-12-01', headline: 'Tie B', dek: 'Summary B.', takeaway: 'Not B.' }),
    article({ slug: 'newest', publishedOn: '2026-11-06', headline: 'Newest piece', dek: 'Newest summary.' }),
    article({ slug: 'tie-a', publishedOn: '2026-06-01', headline: 'Tie A', dek: 'Summary A.' }),
    article({ slug: 'oldest', publishedOn: '2026-01-01', headline: 'Oldest piece', dek: 'Oldest summary.' }),
  ]

  it('picks the newest entries by publish date and keeps same-day file order', () => {
    expect(homepageLatestAnalysis(3, articles).map(card => card.slug)).toEqual(['newest', 'tie-b', 'tie-a'])
  })

  it('maps headline, publish date, and dek onto the card, and ignores a later update', () => {
    const [first, second] = homepageLatestAnalysis(2, articles)
    expect(first).toEqual({
      slug: 'newest',
      title: 'Newest piece',
      date: '2026-11-06',
      dateLabel: 'Nov 6, 2026',
      summary: 'Newest summary.',
      href: '/intelligence/analysis/newest',
    })
    expect(second.summary).toBe('Summary B.')
    expect(second.summary).not.toBe('Not B.')
    expect(second.date).toBe('2026-06-01')
  })

  it('honours the limit and returns nothing when asked for none', () => {
    expect(homepageLatestAnalysis(1, articles)).toHaveLength(1)
    expect(homepageLatestAnalysis(0, articles)).toEqual([])
    expect(homepageLatestAnalysis(10, articles)).toHaveLength(articles.length)
    expect(homepageLatestAnalysis(4, [])).toEqual([])
  })

  it('uses the homepage count against the live catalog, newest first', () => {
    expect(HOMEPAGE_LATEST_ANALYSIS_COUNT).toBeGreaterThanOrEqual(3)
    expect(HOMEPAGE_LATEST_ANALYSIS_COUNT).toBeLessThanOrEqual(5)
    const cards = homepageLatestAnalysis()
    const expected = latestAnalysis(HOMEPAGE_LATEST_ANALYSIS_COUNT)
    expect(cards.map(card => card.slug)).toEqual(expected.map(article => article.slug))
    expect(cards).toHaveLength(Math.min(HOMEPAGE_LATEST_ANALYSIS_COUNT, ANALYSIS_ARTICLES.length))
    for (let i = 1; i < cards.length; i++) expect(cards[i - 1].date >= cards[i].date).toBe(true)
    for (const card of cards) {
      const source = expected.find(article => article.slug === card.slug)!
      expect(card.title).toBe(source.headline)
      expect(card.summary).toBe(source.dek)
      expect(card.href).toBe(`/intelligence/analysis/${card.slug}`)
    }
  })
})

describe('homepage Daily Brief campaign', () => {
  it('uses an allowlisted campaign id', () => {
    expect(BRIEF_CTA_KEYS.homeLatest).toBe('campaign_home_latest')
    expect(newsletterSource(`?source=${BRIEF_CTA_KEYS.homeLatest}`)).toBe('newsletter_campaign_home_latest')
  })
})

describe('homepage wiring', () => {
  it('renders title, date, summary, and a link for each selected article', () => {
    const cards = homepageLatestAnalysis(2, [
      article({ slug: 'ebay-example', publishedOn: '2026-11-06', headline: 'eBay fee example', dek: 'A one-line fee summary.' }),
    ])
    expect(cards[0].dateLabel).toBe('Nov 6, 2026')
    const html = renderToStaticMarkup(createElement(HomepageLatestAnalysis, { articles: cards }) as ReactElement)
    expect(html).toContain('Latest analysis')
    expect(html).toContain('href="/intelligence/analysis/ebay-example"')
    expect(html).toContain('eBay fee example')
    expect(html).toContain('A one-line fee summary.')
    expect(html).toContain('dateTime="2026-11-06"')
    expect(html).toContain('Nov 6, 2026')
    expect(html).toContain('href="/intelligence/analysis"')
    expect(html).toContain('href="/holiday-2026"')
    expect(html).toContain('Black Friday &amp; Cyber Monday 2026 seller hub')
    expect(renderToStaticMarkup(createElement(HomepageLatestAnalysis, { articles: [] }) as ReactElement)).toBe('')
  })

  it('places the campaign signup and the selected articles on the homepage', () => {
    const home = readFileSync(join(process.cwd(), 'components/home-page-client.tsx'), 'utf8')
    const page = readFileSync(join(process.cwd(), 'app/page.tsx'), 'utf8')
    expect(home).toContain('BRIEF_CTA_KEYS.homeLatest')
    expect(home).toContain('<HomepageLatestAnalysis')
    expect(page).toContain('homepageLatestAnalysis()')
  })
})

function htmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

describe('homepage fee references and latest analysis', () => {
  const forbidden = /keepa|everbee|jungle scout|helium\s*10|supabase|\bCPI\b|probabilit|\bodds\b/i

  it('builds fee-hub, comparison, and analysis links from the data sources', () => {
    const references = homepageReferences()
    const hubs = HOMEPAGE_FEE_HUB_SLUGS.map(slug => {
      const marketplace = getMarketplace(slug)!
      return { href: `/fees/${marketplace.slug}`, label: `${marketplace.name} fees by category` }
    })
    const comparisons = getAllPairs().slice(0, HOMEPAGE_COMPARE_LINK_COUNT).map(pair => ({
      href: `/fees/compare/${pair.slug}`,
      label: `${pair.a.shortName} vs ${pair.b.shortName} seller fees`,
    }))
    expect(HOMEPAGE_REFERENCE_ANALYSIS_COUNT).toBe(6)
    expect(references.fees.map(item => item.href)).toEqual([
      ...hubs.map(item => item.href),
      ...comparisons.map(item => item.href),
      '/fees/changelog',
    ])
    expect(references.fees.map(item => item.label)).toEqual([
      ...hubs.map(item => item.label),
      ...comparisons.map(item => item.label),
      'Marketplace fee change log',
    ])
    expect(references.reading).toEqual([
      { href: '/guides', label: 'Ecommerce operator guides and free worksheets' },
      { href: ANSWERS_PATH, label: 'Questions sellers ask' },
    ])
    const newest = latestAnalysis(HOMEPAGE_REFERENCE_ANALYSIS_COUNT)
    expect(newest).toHaveLength(HOMEPAGE_REFERENCE_ANALYSIS_COUNT)
    expect(references.analysis.map(item => item.href)).toEqual(newest.map(article => `/intelligence/analysis/${article.slug}`))
    expect(references.analysis.map(item => item.label)).toEqual(newest.map(article => article.headline))
    for (let i = 1; i < references.analysis.length; i++) {
      expect(references.analysis[i - 1].date >= references.analysis[i].date).toBe(true)
    }
    const hrefs = [...references.fees, ...references.reading, ...references.analysis].map(item => item.href)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    for (const href of hrefs) expect(href).not.toMatch(/\/sale\/|\/on-a-/)
  })

  it('renders those links as anchors, including the six newest analyses', () => {
    const references = homepageReferences()
    const html = renderToStaticMarkup(createElement(HomepageFeeReferences, { references }) as ReactElement)
    expect(html).toContain('id="homepage-fee-references"')
    expect(html).toContain('Fee references and latest analysis')
    for (const item of [...references.fees, ...references.reading, ...references.analysis]) {
      expect(html).toContain(`href="${item.href}"`)
      expect(html).toContain(htmlText(item.label))
    }
    expect(html).not.toMatch(/\/sale\/|\/on-a-/)
    expect(html).not.toMatch(forbidden)
    expect(references.analysis.length).toBe(Math.min(HOMEPAGE_REFERENCE_ANALYSIS_COUNT, ANALYSIS_ARTICLES.length))
  })

  it('follows publish date when the catalog is replaced', () => {
    const references = homepageReferences([
      article({ slug: 'older', publishedOn: '2026-01-02', headline: 'Older piece', dek: 'Older summary.' }),
      article({ slug: 'newest', publishedOn: '2026-11-06', headline: 'Newest piece', dek: 'Newest summary.' }),
      article({ slug: 'middle', publishedOn: '2026-06-01', headline: 'Middle piece', dek: 'Middle summary.' }),
    ])
    expect(references.analysis.map(item => item.href)).toEqual([
      '/intelligence/analysis/newest',
      '/intelligence/analysis/middle',
      '/intelligence/analysis/older',
    ])
    const html = renderToStaticMarkup(createElement(HomepageFeeReferences, { references }) as ReactElement)
    expect(html.indexOf('href="/intelligence/analysis/newest"')).toBeLessThan(html.indexOf('href="/intelligence/analysis/middle"'))
    expect(html.indexOf('href="/intelligence/analysis/middle"')).toBeLessThan(html.indexOf('href="/intelligence/analysis/older"'))
  })

  it('is rendered on the server homepage, beside the existing analysis cards', () => {
    const page = readFileSync(join(process.cwd(), 'app/page.tsx'), 'utf8')
    const home = readFileSync(join(process.cwd(), 'components/home-page-client.tsx'), 'utf8')
    expect(page).toContain('homepageReferences()')
    expect(page).toContain('<HomepageFeeReferences')
    expect(page).toContain('feeReferences=')
    expect(home).toContain('{feeReferences}')
    expect(home.indexOf('<HomepageLatestAnalysis')).toBeLessThan(home.indexOf('{feeReferences}'))
  })
})
