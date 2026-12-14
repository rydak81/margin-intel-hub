#!/usr/bin/env node
// Vercel build: refresh content dates, build Next, then ping IndexNow.
// The ping runs only for production (see scripts/indexnow-submit.mjs) and
// a ping failure must not fail the build.

import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

function run(args) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', env: process.env })
  if (result.error) {
    console.error(result.error.message)
    return 1
  }
  return result.status ?? 1
}

const root = fileURLToPath(new URL('..', import.meta.url))
process.chdir(root)

run(['scripts/write-content-dates.mjs'])

const nextBin = fileURLToPath(new URL('../node_modules/next/dist/bin/next', import.meta.url))
const buildStatus = run([nextBin, 'build'])
if (buildStatus !== 0) process.exit(buildStatus)

const pingStatus = run(['scripts/indexnow-submit.mjs', '--on-deploy'])
if (pingStatus !== 0) console.error(`[indexnow] deploy ping exited ${pingStatus}; the build still succeeds`)
process.exit(0)
