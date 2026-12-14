'use client'

import Link from 'next/link'
import { track } from '@vercel/analytics'
import type { ReactNode } from 'react'

/** Internal page link. Clicks use the same Vercel Analytics `track` call as other in-site CTAs. */
export function NewerCoverageLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold text-primary underline"
      onClick={() => {
        try { track('newer_coverage_click', { resource: href }) } catch { /* analytics must not block the click */ }
      }}
    >
      {children}
    </Link>
  )
}
