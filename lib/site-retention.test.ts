import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

describe('news pages keep readers on MarketplaceBeta', () => {
  const news = read('app/news/[id]/page.tsx')
  const dashboard = read('components/intelligence-dashboard.tsx')
  const modal = read('components/article-detail-modal.tsx')

  it('has no mid-article or card-sized call-out sending readers to the original source', () => {
    expect(news).not.toMatch(/Read the complete story/)
    expect(news).not.toMatch(/View original/)
    expect(dashboard).not.toMatch(/Original source/)
  })

  it('still credits the source with one small, nofollow citation link', () => {
    expect(news).toMatch(/Source: \{article\.sourceName\}/)
    for (const src of [news, modal]) {
      const outbound = [...src.matchAll(/href=\{article\.sourceUrl\}[\s\S]{0,120}?rel="([^"]+)"/g)].map(m => m[1])
      expect(outbound.length).toBeGreaterThan(0)
      for (const rel of outbound) expect(rel).toContain('nofollow')
    }
  })
})
