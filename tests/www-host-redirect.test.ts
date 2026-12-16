import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import type { Redirect } from 'next/dist/lib/load-custom-routes'
import config from '../next.config.mjs'

const require = createRequire(import.meta.url)
const { getPathMatch } = require('next/dist/shared/lib/router/utils/path-match')
const { matchHas, prepareDestination } = require('next/dist/shared/lib/router/utils/prepare-destination')
const { getRedirectStatus, modifyRouteRegex } = require('next/dist/lib/redirect-status')
const { stringifyQuery } = require('next/dist/server/server-route-utils')

// Same matcher next builds for a user redirect, including the /_next exclusion.
function redirectMatcher(source: string) {
  return getPathMatch(source, {
    strict: true,
    removeUnnamedParams: true,
    regexModifier: (regex: string) => modifyRouteRegex(regex, ['/_next']),
  })
}

const WWW = 'www.marketplacebeta.com'
const APEX = 'https://marketplacebeta.com'

function locationFor(route: Redirect, pathname: string, query: Record<string, string>, host: string) {
  const params = redirectMatcher(route.source)(pathname)
  if (!params) return null
  const req = { headers: { host } }
  if (route.has || route.missing) {
    const hasParams = matchHas(req, query, route.has, route.missing)
    if (!hasParams) return null
    Object.assign(params, hasParams)
  }
  const { parsedDestination } = prepareDestination({
    appendParamsToQuery: false,
    destination: route.destination,
    params,
    query,
  })
  const queryOut = parsedDestination.query
  delete parsedDestination.query
  const search = stringifyQuery(req, queryOut)
  const origin = parsedDestination.hostname
    ? `${parsedDestination.protocol}//${parsedDestination.hostname}`
    : ''
  return {
    status: getRedirectStatus(route),
    location: `${origin}${parsedDestination.pathname}${search ? `?${search}` : ''}${parsedDestination.hash || ''}`,
  }
}

async function loadRedirects(): Promise<Redirect[]> {
  if (!config.redirects) throw new Error('next.config.mjs redirects() is missing')
  return config.redirects()
}

test('www host redirects permanently to the same apex path and query', async () => {
  const redirects = await loadRedirects()
  const www = redirects.filter(route => route.has?.some(item => item.type === 'host' && item.value === WWW))
  assert.equal(www.length, 1)
  assert.equal(redirects[0], www[0])
  assert.deepEqual(www[0], {
    source: '/:path*',
    has: [{ type: 'host', value: WWW }],
    destination: `${APEX}/:path*`,
    permanent: true,
  })

  const cases = [
    ['/', '', APEX],
    ['/sitemap.xml', '', `${APEX}/sitemap.xml`],
    ['/fees/amazon', 'x=1', `${APEX}/fees/amazon?x=1`],
    ['/news/art_abc', 'utm=a&ref=b', `${APEX}/news/art_abc?utm=a&ref=b`],
  ]
  const rule = www[0]
  if (!rule) throw new Error('www host redirect missing')
  for (const [pathname, search, expected] of cases) {
    const query = Object.fromEntries(new URLSearchParams(search))
    const hit = locationFor(rule, pathname, query, WWW)
    assert.ok(hit, pathname)
    assert.equal(hit.status, 308)
    assert.equal(hit.location, expected)
  }
})

test('apex and preview hosts are not redirected by the www rule', async () => {
  const redirects = await loadRedirects()
  const www = redirects[0]
  if (!www) throw new Error('www host redirect missing')
  const untouched = [
    'marketplacebeta.com',
    'marketplacebeta.com:443',
    'preview.marketplacebeta.com',
    'marketplacebeta.com.evil.example',
    'v0-vercel-app-update-bpath-projects.vercel.app',
    'margin-intel-hub-git-cursor-www-apex-redirect.vercel.app',
    'localhost:3000',
  ]
  for (const host of untouched) {
    assert.equal(locationFor(www, '/sitemap.xml', { x: '1' }, host), null, host)
    assert.equal(locationFor(www, '/', {}, host), null, host)
  }
  const followed = locationFor(www, '/fees/amazon', { x: '1' }, 'marketplacebeta.com')
  assert.equal(followed, null)

  for (const route of redirects) {
    const hosts = (route.has ?? []).filter(item => item.type === 'host').map(item => item.value)
    assert.deepEqual(hosts.filter(host => host !== WWW), [])
    if (route.destination.startsWith('http://') || route.destination.startsWith('https://')) {
      assert.equal(new URL(route.destination).hostname, 'marketplacebeta.com')
    } else {
      assert.equal(route.destination.startsWith('/'), true)
    }
  }
  assert.deepEqual(
    redirects.filter(route => !route.has).map(route => ({ source: route.source, destination: route.destination, permanent: route.permanent })),
    [
      { source: '/desktop-manufacturing', destination: '/ai', permanent: true },
      { source: '/answers/ebay_trading_cards', destination: '/answers/ebay-trading-card-fees', permanent: true },
      { source: '/fees/walmart/cell-phones', destination: '/fees/walmart', permanent: true },
      { source: '/solutions/:path*', destination: '/tools', permanent: true },
      { source: '/tools/repricer/:path*', destination: '/tools', permanent: true },
      { source: '/partners/:path*', destination: '/articles', permanent: true },
      { source: '/community/:path*', destination: '/articles', permanent: true },
    ],
  )
})

test('canonical, sitemap, and robots sources use the apex host', () => {
  for (const file of ['app/robots.ts', 'app/sitemap.ts', 'app/layout.tsx', '.env.example']) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
    const urls = source.match(/https?:\/\/[^\s'"`)]+/g) ?? []
    const hosts = urls.map(url => new URL(url).hostname)
    assert.equal(hosts.some(host => host === 'www.marketplacebeta.com'), false, file)
    assert.equal(hosts.some(host => host === 'marketplacebeta.com'), true, file)
  }
})
