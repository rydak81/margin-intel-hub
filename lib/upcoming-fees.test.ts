import { existsSync } from 'node:fs'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import sitemap from '@/app/sitemap'
import { ANSWER_PAGES } from '@/lib/answers'
import { getAnalysis, type AnalysisArticle } from '@/lib/analysis'
import { BRIEF_CTA_KEYS } from '@/lib/brief-cta'
import { newsletterSource } from '@/lib/newsletter-source'
import { buildLlmsTxt } from '@/lib/llms-txt'
import {
  UPCOMING_FEE_CHANGES,
  UPCOMING_FEE_CUTOFF,
  UPCOMING_FEES_AS_OF,
  UPCOMING_FEES_DESCRIPTION,
  UPCOMING_FEES_PATH,
  UPCOMING_FEES_TITLE,
  isoDateUTC,
  partitionUpcomingFees,
  upcomingFeeSource,
  type UpcomingFeeChange,
} from '@/lib/upcoming-fees'

vi.mock('@/components/premium-site-header', () => ({ PremiumSiteHeader: () => null }))
vi.mock('@/components/premium-site-footer', () => ({ PremiumSiteFooter: () => null }))
vi.mock('@/lib/supabase/admin', () => ({ createAdminClient: () => { throw new Error('No database in this test') } }))

const SITE = 'https://marketplacebeta.com'
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const TOOL_NAMES = [['kee', 'pa'], ['ever', 'bee'], ['supa', 'base']].map(parts => parts.join(''))
const FORBIDDEN = new RegExp(`${TOOL_NAMES.join('|')}|\\bcpi\\b|probabilit|\\bodds\\b`, 'i')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;')

function articleText(article: AnalysisArticle): string {
  return [
    article.headline,
    article.dek,
    article.takeaway,
    ...article.sections.flatMap(section => [
      section.title,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      ...(section.table ? [section.table.caption, ...section.table.headings, ...section.table.rows.flat()] : []),
    ]),
    ...article.sources.flatMap(source => [source.label, source.context]),
  ].join('\n')
}

function excerptsContainDate(excerpts: readonly string[], iso: string): boolean {
  const [year, monthNumber, dayNumber] = iso.split('-')
  const month = MONTHS[Number(monthNumber) - 1]
  const day = String(Number(dayNumber))
  const blob = excerpts.join('\n')
  const dayPattern = new RegExp(`(?:${month}|${month.slice(0, 3)})\\s+${day}(?!\\d)`)
  const yearPattern = new RegExp(`(?<!\\d)${year}(?!\\d)`)
  return dayPattern.test(blob) && yearPattern.test(blob)
}

function figures(text: string): string[] {
  return text.match(/\$\d+(?:,\d{3})*(?:\.\d+)?|\d+(?:\.\d+)?%|\d+ lb|\b28 days\b|\b2\.5 times\b/g) ?? []
}

function row(overrides: Partial<UpcomingFeeChange> & Pick<UpcomingFeeChange, 'id' | 'effectiveDate'>): UpcomingFeeChange {
  return {
    party: 'UPS',
    change: 'Sample change.',
    sourcePath: '/intelligence/analysis/ups-fedex-2027-rate-increase-small-sellers',
    excerpts: ['December 21, 2026'],
    ...overrides,
  }
}

describe('upcoming fee calendar dates', () => {
  it('sorts upcoming soonest first and moves earlier dates into recently took effect', () => {
    const entries = [
      row({ id: 'later', effectiveDate: '2027-03-01' }),
      row({ id: 'same-day-first', effectiveDate: '2026-12-21' }),
      row({ id: 'middle', effectiveDate: '2027-01-04' }),
      row({ id: 'same-day-second', effectiveDate: '2026-12-21' }),
    ]
    const onTheDay = partitionUpcomingFees(entries, '2026-12-21')
    expect(onTheDay.upcoming.map(entry => entry.id)).toEqual(['same-day-first', 'same-day-second', 'middle', 'later'])
    expect(onTheDay.recent).toEqual([])

    const after = partitionUpcomingFees(entries, '2027-01-04')
    expect(after.upcoming.map(entry => entry.id)).toEqual(['middle', 'later'])
    expect(after.recent.map(entry => entry.id)).toEqual(['same-day-first', 'same-day-second'])

    const pastAll = partitionUpcomingFees(entries, '2027-03-02')
    expect(pastAll.upcoming).toEqual([])
    expect(pastAll.recent.map(entry => entry.id)).toEqual(['later', 'middle', 'same-day-first', 'same-day-second'])
  })

  it('keeps only dated changes on or after December 1, 2026, in date order', () => {
    expect(UPCOMING_FEE_CHANGES.length).toBeGreaterThan(0)
    const ids = UPCOMING_FEE_CHANGES.map(entry => entry.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const entry of UPCOMING_FEE_CHANGES) {
      expect(entry.effectiveDate, entry.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(entry.effectiveDate >= UPCOMING_FEE_CUTOFF, entry.id).toBe(true)
      expect(entry.change, entry.id).not.toMatch(/hypothesis|our arithmetic|unconfirmed|\bLoop\b/i)
      expect(entry.change, entry.id).not.toMatch(FORBIDDEN)
    }
    const sorted = UPCOMING_FEE_CHANGES.map(entry => entry.effectiveDate).slice().sort()
    expect(UPCOMING_FEE_CHANGES.map(entry => entry.effectiveDate)).toEqual(sorted)
  })

  it('traces every figure and effective date to a verbatim excerpt on the source page', () => {
    for (const entry of UPCOMING_FEE_CHANGES) {
      const source = upcomingFeeSource(entry)
      const article = getAnalysis(source.href.replace('/intelligence/analysis/', ''))
      expect(article, entry.id).toBeDefined()
      const text = articleText(article!)
      for (const excerpt of entry.excerpts) expect(text, `${entry.id}: ${excerpt}`).toContain(excerpt)
      expect(excerptsContainDate(entry.excerpts, entry.effectiveDate), entry.id).toBe(true)
      for (const figure of figures(entry.change)) expect(entry.excerpts.join('\n'), `${entry.id}: ${figure}`).toContain(figure)
    }
  })
})

describe('/fees/upcoming page', () => {
  it('keeps the title and description inside the existing limits and sets the canonical', async () => {
    const { metadata, revalidate } = await import('@/app/fees/upcoming/page')
    expect(UPCOMING_FEES_TITLE.length).toBeLessThanOrEqual(60)
    expect(UPCOMING_FEES_DESCRIPTION.length).toBeLessThan(155)
    expect(UPCOMING_FEES_DESCRIPTION.length).toBeLessThanOrEqual(160)
    expect(metadata.title).toBe(`${UPCOMING_FEES_TITLE} | MarketplaceBeta`)
    expect(String(metadata.title).length).toBeLessThanOrEqual(60)
    expect(metadata.description).toBe(UPCOMING_FEES_DESCRIPTION)
    expect(metadata.alternates?.canonical).toBe(`${SITE}${UPCOMING_FEES_PATH}`)
    expect(revalidate).toBe(86400)
  })

  it('renders the dated lines, ItemList JSON-LD, the as-of date, and the Brief source', async () => {
    const { default: Page } = await import('@/app/fees/upcoming/page')
    const html = renderToStaticMarkup(Page() as ReactElement)
    const builtOn = isoDateUTC()
    const { upcoming, recent } = partitionUpcomingFees(UPCOMING_FEE_CHANGES, builtOn)
    expect(html).toContain('<h1')
    expect(html).toContain('Upcoming marketplace fee and shipping changes')
    expect(html).toContain(`dateTime="${UPCOMING_FEES_AS_OF}"`)
    expect(html).toContain('December 8, 2026')
    expect(html).toContain('id="upcoming"')
    if (recent.length > 0) expect(html).toContain('id="recent"')
    else expect(html).not.toContain('id="recent"')
    for (const entry of [...upcoming, ...recent]) {
      expect(html, entry.id).toContain(`id="${entry.id}"`)
      expect(html, entry.id).toContain(`dateTime="${entry.effectiveDate}"`)
      expect(html, entry.id).toContain(esc(entry.change))
      expect(html, entry.id).toContain(`href="${entry.sourcePath}"`)
    }
    expect(html).toContain('href="/fees/changelog"')
    expect(html).toContain('href="/answers/amazon-fba-fees-2027"')
    expect(html).toContain(`href="/newsletter?source=${BRIEF_CTA_KEYS.feeUpcoming}#subscribe"`)
    expect(BRIEF_CTA_KEYS.feeUpcoming).toBe('campaign_cta_fee_upcoming')
    expect(newsletterSource(`?source=${BRIEF_CTA_KEYS.feeUpcoming}`)).toBe(`newsletter_${BRIEF_CTA_KEYS.feeUpcoming}`)
    expect(html).not.toMatch(FORBIDDEN)

    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
      const parsed = JSON.parse(match[1])
      return Array.isArray(parsed) ? parsed : [parsed]
    })
    const page = blocks.find(block => block['@type'] === 'CollectionPage')
    expect(page.url).toBe(`${SITE}${UPCOMING_FEES_PATH}`)
    expect(page.dateModified).toBe(UPCOMING_FEES_AS_OF)
    expect(page.mainEntity['@type']).toBe('ItemList')
    expect(page.mainEntity.itemListElement).toHaveLength(UPCOMING_FEE_CHANGES.length)
    expect(page.mainEntity.itemListElement.map((item: { url: string }) => item.url)).toEqual(
      [...upcoming, ...recent].map(entry => `${SITE}${entry.sourcePath}`),
    )
    expect(blocks.some(block => block['@type'] === 'BreadcrumbList')).toBe(true)
  })

  it('renders fee-table links for Amazon, Walmart, eBay, Etsy and TikTok Shop', async () => {
    const { default: Page } = await import('@/app/fees/upcoming/page')
    const html = renderToStaticMarkup(Page() as ReactElement)
    expect(html).toContain('Fee tables by marketplace')
    for (const href of ['/fees/amazon', '/fees/walmart', '/fees/ebay', '/fees/etsy', '/fees/tiktok-shop']) {
      expect(html, href).toContain(`href="${href}"`)
    }
  })

  it('is in the sitemap and llms.txt, and linked from the fee hub and the change log', async () => {
    const urls = (await sitemap()).map(entry => entry.url)
    expect(urls.filter(url => url === `${SITE}${UPCOMING_FEES_PATH}`)).toHaveLength(1)
    expect(buildLlmsTxt()).toContain(`${SITE}${UPCOMING_FEES_PATH}`)
    const { default: Fees } = await import('@/app/fees/page')
    const { default: Changelog } = await import('@/app/fees/changelog/page')
    expect(renderToStaticMarkup(createElement(Fees))).toContain(`href="${UPCOMING_FEES_PATH}"`)
    expect(renderToStaticMarkup(Changelog() as ReactElement)).toContain(`href="${UPCOMING_FEES_PATH}"`)
  })

  it('leaves the checked seed pages that are undated or unconfirmed off the calendar', () => {
    expect(getAnalysis('amazon-2027-fba-fee-changes-storage-low-inventory')).toBeDefined()
    expect(getAnalysis('ups-fedex-2027-rate-increase-small-sellers')).toBeDefined()
    expect(getAnalysis('usps-january-2027-price-change-fuel-surcharge')).toBeDefined()
    expect(getAnalysis('q4-2026-parcel-surcharge-calendar')).toBeDefined()
    expect(existsSync('app/fees/tiktok-shop/fee-change-2026/page.tsx')).toBe(true)
    expect(ANSWER_PAGES.some(page => page.slug === 'amazon-fba-fees-2027')).toBe(true)
    expect(UPCOMING_FEE_CHANGES.every(entry => !entry.sourcePath.includes('tiktok'))).toBe(true)
    // The Oct 27 piece had no date for the fuel surcharge; the Dec 8 filing piece dates it.
    // Any USPS fuel-surcharge line must cite the filing and keep its PRC-review caveat.
    for (const entry of UPCOMING_FEE_CHANGES.filter(e => e.party === 'USPS' && /fuel surcharge/i.test(e.change))) {
      expect(entry.sourcePath, entry.id).toBe('/intelligence/analysis/usps-january-2027-price-filing-fuel-surcharge-repricing-fee')
      expect(entry.change, entry.id).toMatch(/subject to PRC review/)
    }
    expect(UPCOMING_FEE_CHANGES.some(entry => entry.party === 'USPS' && /temporary .* end/i.test(entry.change))).toBe(false)
  })
})
