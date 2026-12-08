#!/usr/bin/env node
// Record last git commit dates for sitemap pages that have no date in their data.
// A shallow clone treats its history boundary as a root commit, so `git log`
// reports that boundary's date for every older file. Those results are ignored
// and the committed fallback stays. A date is recorded only when the commit
// that actually changed the file is in the fetched history.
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

/** SHAs in `.git/shallow`: the history boundary of a shallow clone. */
export function parseShallowBoundaries(text) {
  if (!text) return new Set()
  return new Set(String(text).split(/\s+/).map(line => line.trim().toLowerCase()).filter(line => /^[0-9a-f]{40}$/.test(line)))
}

/**
 * Keep a commit date only when it is a real day and not the shallow boundary.
 * A boundary commit looks like it introduced every older file.
 */
export function acceptCommitDate(sha, date, boundaries) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null
  const id = typeof sha === 'string' ? sha.trim().toLowerCase() : ''
  if (id && boundaries && boundaries.has(id)) return null
  return date
}

function readShallowBoundaries() {
  const shallow = spawnSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' })
  if ((shallow.stdout || '').trim() !== 'true') return new Set()
  const pathResult = spawnSync('git', ['rev-parse', '--git-path', 'shallow'], { encoding: 'utf8' })
  try {
    const text = readFileSync((pathResult.stdout || '').trim(), 'utf8')
    const boundaries = parseShallowBoundaries(text)
    // Shallow, but the boundary list could not be read: do not trust any date.
    return boundaries.size ? boundaries : null
  } catch {
    return null
  }
}

function gitDate(file, boundaries) {
  if (boundaries === null) return null
  const result = spawnSync('git', ['log', '-1', '--format=%H%x09%cs', '--', file], { encoding: 'utf8' })
  if (result.status !== 0) return null
  const [sha, date] = (result.stdout || '').trim().split('\t')
  return acceptCommitDate(sha, date, boundaries)
}

function recordContentDates() {
  let current = {}
  try { current = JSON.parse(readFileSync(outPath, 'utf8')) } catch { current = {} }
  const boundaries = readShallowBoundaries()
  const next = { ...current }
  let updated = 0
  let kept = 0
  for (const file of FILES) {
    const date = gitDate(file, boundaries)
    if (!date) { kept += 1; continue }
    if (next[file] !== date) updated += 1
    next[file] = date
  }
  const sorted = {}
  for (const key of Object.keys(next).sort()) sorted[key] = next[key]
  writeFileSync(outPath, `${JSON.stringify(sorted, null, 2)}\n`)
  console.log(`[content-dates] recorded ${Object.keys(sorted).length} file date(s), ${updated} updated, ${kept} kept.`)
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  try { recordContentDates() } catch (err) { console.warn(`[content-dates] skipped: ${err.message}`) }
}
