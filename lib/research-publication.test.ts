import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { RESEARCH_ARTICLES } from '@/lib/research-articles'
import { buildLlmsTxt } from '@/lib/llms-txt'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const UNREVIEWED_CLAIMS = [
  'not individually human-reviewed',
  'not human-reviewed',
  'not reviewed by a human',
  'no individual human review',
  'no individual human-review',
  'individually reviewed by a human',
  'human-review attestation',
  'no-individual-human-review',
]

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.git' || name === '.next') continue
    const path = join(dir, name)
    if (statSync(path).isDirectory()) sourceFiles(path, out)
    else if (/\.(ts|tsx|js|jsx|md|json|txt|html|py)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name)) out.push(path)
  }
  return out
}

describe('automated research publication', () => {
  it('keeps public table counts consistent with the dated evidence', () => {
    const data = JSON.parse(readFileSync('public/research/headline-coverage-2026-11-02.json','utf8'))
    const table = RESEARCH_ARTICLES[0].sections.find(s=>s.id==='results')!.table!
    expect(data.complete).toBe(true)
    expect(data.metrics).toHaveLength(table.rows.length)
    data.metrics.forEach((m: {baselineHits:number;baselineN:number;currentHits:number;currentN:number}, i: number) => {
      expect(table.rows[i][1]).toBe(`${m.baselineHits} / ${m.baselineN}`)
      expect(table.rows[i][2]).toBe(`${m.currentHits} / ${m.currentN}`)
    })
  })
  it('uses a brief AI disclosure and does not say the article is unreviewed', async () => {
    const {default:Page} = await import('@/app/intelligence/analysis/[slug]/page')
    const el = await Page({params:Promise.resolve({slug:RESEARCH_ARTICLES[0].slug})})
    const html = renderToStaticMarkup(createElement(()=>el))
    expect(html).toContain('AI-assisted research and review.')
    expect(html).toContain('/editorial-policy')
    expect(html).not.toContain('Not individually human-reviewed')
    expect(html).not.toContain('not human-reviewed')
    expect(html).not.toContain('not reviewed by a human')
    expect(html).not.toContain('AI-assisted, human-reviewed analysis.')
    expect(html).not.toContain('Every figure links to its source below')
    expect(html).toContain('application/ld+json')
    expect(html).toContain('headline-coverage-2026-11-02.json')
  })
  it('appears in the machine-readable article directory', () => {
    const llms = buildLlmsTxt()
    expect(llms).toContain(`/intelligence/analysis/${RESEARCH_ARTICLES[0].slug}`)
    expect(llms).toContain('AI-assisted research and review')
    for (const claim of UNREVIEWED_CLAIMS) expect(llms.toLowerCase()).not.toContain(claim)
  })
  it('does not say published content is unreviewed by a human', () => {
    const hits: string[] = []
    for (const path of sourceFiles('.')) {
      const text = readFileSync(path, 'utf8').toLowerCase()
      for (const claim of UNREVIEWED_CLAIMS) {
        if (text.includes(claim)) hits.push(`${path}: ${claim}`)
      }
    }
    expect(hits).toEqual([])
  })
})
