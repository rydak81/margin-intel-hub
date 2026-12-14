#!/usr/bin/env node
// Submit MarketplaceBeta URLs to IndexNow (Bing, Yandex, Seznam, Naver...).
//
// The key is public. It lives in lib/indexnow.ts (INDEXNOW_KEY) and in
// public/<key>.txt. INDEXNOW_KEY in the environment overrides it when valid.
//
//   node scripts/indexnow-submit.mjs                         # dry run, whole sitemap
//   node scripts/indexnow-submit.mjs --since 2026-11-01      # lastmod >= date
//   node scripts/indexnow-submit.mjs --url https://marketplacebeta.com/fees/amazon
//   node scripts/indexnow-submit.mjs --since 2026-11-01 --submit
//   node scripts/indexnow-submit.mjs --on-deploy             # production builds only
//
// --on-deploy pings only when VERCEL=1 and VERCEL_ENV=production. Preview,
// development, and local builds make no network call. Failures are logged
// and do not fail the process. The key is never printed. /news/* is excluded.
// See docs/indexnow.md.

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
export const DEFAULT_HOST = 'marketplacebeta.com'
export const MAX_URLS_PER_REQUEST = 10_000

const KEY_SOURCE = new URL('../lib/indexnow.ts', import.meta.url)

/** Same rule as lib/indexnow.ts: 8-128 letters, digits and dashes. */
export function validIndexNowKey(key) {
  return typeof key === 'string' && /^[A-Za-z0-9-]{8,128}$/.test(key)
}

/** The committed key. One constant, in lib/indexnow.ts. */
export function committedIndexNowKey(source = readFileSync(KEY_SOURCE, 'utf8')) {
  const match = source.match(/export const INDEXNOW_KEY = '([0-9a-f]{32})'/)
  if (!match) throw new Error('INDEXNOW_KEY constant missing from lib/indexnow.ts')
  return match[1]
}

/** Env INDEXNOW_KEY overrides the committed key when it is valid. */
export function resolveKey(env = process.env, log = () => {}) {
  const override = env.INDEXNOW_KEY?.trim()
  if (override) {
    if (validIndexNowKey(override)) return override
    log('INDEXNOW_KEY is set but not a valid IndexNow key; using the committed key.')
  }
  return committedIndexNowKey()
}

/**
 * Committed key is served at /<key>.txt. An override is served by the
 * /indexnow-key.txt route, which reads the same resolver.
 */
export function keyLocationFor(key, host = DEFAULT_HOST, committed = committedIndexNowKey()) {
  if (key === committed) return `https://${host}/${committed}.txt`
  return `https://${host}/indexnow-key.txt`
}

/** Production deploys on Vercel only. Preview, development, and non-Vercel builds skip. */
export function shouldPingOnDeploy(env = process.env) {
  return env.VERCEL === '1' && env.VERCEL_ENV === 'production'
}

/** <url> entries of a sitemap.xml as { loc, lastmod }. */
export function parseSitemap(xml) {
  const entries = []
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>\s*([^<\s]+)\s*<\/loc>/.exec(m[1])?.[1]
    if (!loc) continue
    const lastmod = /<lastmod>\s*([^<\s]+)\s*<\/lastmod>/.exec(m[1])?.[1] ?? null
    entries.push({ loc: loc.replace(/&amp;/g, '&'), lastmod })
  }
  return entries
}

function day(lastmod) {
  return lastmod ? String(lastmod).slice(0, 10) : ''
}

/** Rewrite www to the apex host. Drop anything that is not https on that host. */
export function apexHref(loc, host = DEFAULT_HOST) {
  try {
    const url = new URL(loc)
    if (url.protocol !== 'https:') return null
    if (url.hostname === `www.${host}`) url.hostname = host
    if (url.hostname !== host) return null
    url.hash = ''
    return url.href
  } catch {
    return null
  }
}

/** Keep https URLs on `host`, drop /news/*, optional lastmod >= since, dedupe. */
export function selectUrls(entries, { host = DEFAULT_HOST, since = null } = {}) {
  const sinceMs = since ? Date.parse(since) : NaN
  const seen = new Set()
  const out = []
  for (const { loc, lastmod } of entries) {
    const href = apexHref(loc, host)
    if (!href) continue
    const url = new URL(href)
    if (url.pathname.startsWith('/news/')) continue
    if (Number.isFinite(sinceMs)) {
      const t = lastmod ? Date.parse(lastmod) : NaN
      if (!Number.isFinite(t) || t < sinceMs) continue
    }
    if (!seen.has(url.href)) { seen.add(url.href); out.push(url.href) }
  }
  return out
}

/**
 * URLs whose lastmod day changed since the previous sitemap, plus new URLs.
 * Pass previousXml null to keep the full current list.
 */
export function selectChangedUrls(currentXml, previousXml, host = DEFAULT_HOST) {
  const current = parseSitemap(currentXml).map(entry => ({ ...entry, loc: apexHref(entry.loc, host) || entry.loc }))
  if (!previousXml) return selectUrls(current, { host })
  const previous = new Map(parseSitemap(previousXml).map(entry => {
    const loc = apexHref(entry.loc, host) || entry.loc
    return [loc, day(entry.lastmod)]
  }))
  const changed = current.filter(entry => previous.get(entry.loc) !== day(entry.lastmod))
  return selectUrls(changed, { host })
}

/** IndexNow JSON bodies, at most MAX_URLS_PER_REQUEST URLs each. */
export function buildPayloads(urls, key, host = DEFAULT_HOST) {
  const keyLocation = keyLocationFor(key, host)
  const payloads = []
  for (let i = 0; i < urls.length; i += MAX_URLS_PER_REQUEST) {
    payloads.push({ host, key, keyLocation, urlList: urls.slice(i, i + MAX_URLS_PER_REQUEST) })
  }
  return payloads
}

export function parseArgs(argv) {
  const args = { submit: false, since: null, sitemap: null, host: DEFAULT_HOST, urls: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--submit') args.submit = true
    else if (a === '--on-deploy') args.onDeploy = true
    else if (a === '--since') args.since = argv[++i]
    else if (a === '--sitemap') args.sitemap = argv[++i]
    else if (a === '--host') args.host = argv[++i]
    else if (a === '--url') args.urls.push(argv[++i])
    else throw new Error(`Unknown argument: ${a}`)
  }
  if (args.since && !Number.isFinite(Date.parse(args.since))) throw new Error(`--since is not a date: ${args.since}`)
  args.sitemap ??= `https://${args.host}/sitemap.xml`
  return args
}

export function extractSitemapXml(text) {
  if (!text) return null
  const start = text.indexOf('<urlset')
  if (start === -1) return null
  const end = text.indexOf('</urlset>', start)
  if (end === -1) return null
  return text.slice(start, end + '</urlset>'.length)
}

function walkForSitemap(dir, depth) {
  if (depth > 6) return null
  let names
  try { names = readdirSync(dir) } catch { return null }
  for (const name of names) {
    if (name === 'node_modules' || name === 'cache') continue
    const path = join(dir, name)
    let st
    try { st = statSync(path) } catch { continue }
    if (st.isDirectory()) {
      const found = walkForSitemap(path, depth + 1)
      if (found) return found
    } else if (st.size < 2_000_000 && /sitemap/i.test(name)) {
      try {
        const xml = extractSitemapXml(readFileSync(path, 'utf8'))
        if (xml) return xml
      } catch { /* unreadable */ }
    }
  }
  return null
}

/** Sitemap XML written by `next build`, or null when it is not there yet. */
export function findBuiltSitemapXml(root = process.cwd()) {
  const direct = [
    '.next/server/app/sitemap.xml.body',
    '.next/server/app/sitemap.xml.rsc',
    '.next/server/app/sitemap.xml/route.js',
  ]
  for (const rel of direct) {
    try {
      const xml = extractSitemapXml(readFileSync(join(root, rel), 'utf8'))
      if (xml) return xml
    } catch { /* not this layout */ }
  }
  return walkForSitemap(join(root, '.next'), 0)
}

export async function run(argv, { env = process.env, fetchImpl = fetch, log = console.log } = {}) {
  const args = parseArgs(argv)
  const key = resolveKey(env, log)

  let urls
  if (args.urls.length) {
    urls = selectUrls(args.urls.map(loc => ({ loc, lastmod: null })), { host: args.host })
  } else {
    const res = await fetchImpl(args.sitemap)
    if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status} ${args.sitemap}`)
    urls = selectUrls(parseSitemap(await res.text()), { host: args.host, since: args.since })
  }
  if (!urls.length) { log('No URLs selected; nothing to submit.'); return { submitted: 0, urls } }

  const payloads = buildPayloads(urls, key, args.host)
  log(`${urls.length} URL(s) selected${args.since ? ` (lastmod >= ${args.since})` : ''}:`)
  for (const u of urls) log(`  ${u}`)

  if (!args.submit) {
    log(`Dry run: ${payloads.length} request(s) to ${INDEXNOW_ENDPOINT} NOT sent. Add --submit to send.`)
    return { submitted: 0, urls, payloads }
  }

  const keyRes = await fetchImpl(payloads[0].keyLocation, { cache: 'no-store' })
  const served = keyRes.ok ? (await keyRes.text()).trim() : null
  if (served !== key) throw new Error(`${payloads[0].keyLocation} does not serve the IndexNow key (status ${keyRes.status}).`)

  let submitted = 0
  for (const body of payloads) {
    const res = await fetchImpl(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
    })
    log(`IndexNow responded ${res.status} for ${body.urlList.length} URL(s) (200/202 = received; 400/403/422 = key or URL problem; 429 = slow down).`)
    if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow rejected the submission: ${res.status}`)
    submitted += body.urlList.length
  }
  return { submitted, urls }
}

/**
 * After a production build, POST sitemap URLs whose lastmod changed.
 * Never throws. Preview and non-Vercel calls do not touch the network.
 */
export async function runOnDeploy({
  env = process.env,
  fetchImpl = fetch,
  log = console.log,
  loadSitemapXml = () => findBuiltSitemapXml(),
  host = DEFAULT_HOST,
} = {}) {
  if (!shouldPingOnDeploy(env)) {
    log(`IndexNow deploy ping skipped (VERCEL=${env.VERCEL ?? 'unset'}, VERCEL_ENV=${env.VERCEL_ENV ?? 'unset'}).`)
    return { skipped: true, submitted: 0, urls: [] }
  }
  try {
    const key = resolveKey(env, log)
    const xml = await loadSitemapXml()
    if (!xml) {
      log('IndexNow deploy ping skipped: built sitemap was not found.')
      return { skipped: true, submitted: 0, urls: [] }
    }
    let previousXml = null
    try {
      const res = await fetchImpl(`https://${host}/sitemap.xml`, { cache: 'no-store' })
      if (res.ok) previousXml = await res.text()
      else log(`Previous sitemap returned ${res.status}; submitting the full list.`)
    } catch (err) {
      log(`Previous sitemap unavailable (${err.message}); submitting the full list.`)
    }
    const urls = selectChangedUrls(xml, previousXml, host)
    if (!urls.length) {
      log('IndexNow deploy ping: no sitemap URLs changed since the previous deploy.')
      return { skipped: false, submitted: 0, urls }
    }
    const payloads = buildPayloads(urls, key, host)
    log(`IndexNow deploy ping: ${urls.length} URL(s) on ${host}.`)
    let submitted = 0
    for (const body of payloads) {
      const res = await fetchImpl(INDEXNOW_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(body),
      })
      log(`IndexNow responded ${res.status} for ${body.urlList.length} URL(s).`)
      if (res.status === 200 || res.status === 202) submitted += body.urlList.length
      else log(`IndexNow did not accept the submission (${res.status}).`)
    }
    return { skipped: false, submitted, urls }
  } catch (err) {
    log(`IndexNow deploy ping failed: ${err.message}`)
    return { skipped: false, submitted: 0, urls: [], error: err.message }
  }
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const argv = process.argv.slice(2)
  if (argv.includes('--on-deploy')) {
    runOnDeploy()
      .then(() => process.exit(0))
      .catch(err => { console.error(err.message); process.exit(0) })
  } else {
    run(argv).catch(err => { console.error(err.message); process.exit(1) })
  }
}
