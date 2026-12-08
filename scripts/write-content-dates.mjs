#!/usr/bin/env node
// Record last git commit dates for sitemap pages that have no date in their data.
// A shallow clone (typical on Vercel) only returns a date when the file changed
// inside the fetched history. Missing dates keep the committed fallback.
// Failures are logged and never fail the build.

import { readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

const FILES = [
  'app/page.tsx',
  'app/articles/page.tsx',
  'app/news/page.tsx',
  'app/newsletter/page.tsx',
  'app/about/page.tsx',
  'app/editorial-policy/page.tsx',
  'app/events/page.tsx',
  'lib/events.ts',
  'app/intelligence/page.tsx',
  'app/intelligence/pressure-index/page.tsx',
  'app/intelligence/dossier/page.tsx',
  'app/intelligence/forecasts/page.tsx',
  'lib/forecasts.ts',
  'app/tools/page.tsx',
  'app/tools/repricer/page.tsx',
  'app/tools/repricer/history/page.tsx',
  'app/tools/repricer/sourcing/page.tsx',
  'app/pricing/page.tsx',
  'app/sponsor/page.tsx',
  'lib/operator-guides.ts',
  'app/guides/page.tsx',
  'app/guides/[slug]/page.tsx',
]

const outPath = new URL('../lib/content-lastmod.json', import.meta.url)

function gitDate(file) {
  const result = spawnSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8' })
  if (result.status !== 0) return null
  const date = (result.stdout || '').trim()
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null
}

try {
  let current = {}
  try { current = JSON.parse(readFileSync(outPath, 'utf8')) } catch { current = {} }
  const next = { ...current }
  let updated = 0
  for (const file of FILES) {
    const date = gitDate(file)
    if (!date) continue
    if (next[file] !== date) updated += 1
    next[file] = date
  }
  const sorted = {}
  for (const key of Object.keys(next).sort()) sorted[key] = next[key]
  writeFileSync(outPath, `${JSON.stringify(sorted, null, 2)}\n`)
  console.log(`[content-dates] recorded ${Object.keys(sorted).length} file date(s), ${updated} updated.`)
} catch (err) {
  console.warn(`[content-dates] skipped: ${err.message}`)
}
