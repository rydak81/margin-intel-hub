import Link from 'next/link'
import type { HomepageReferences } from '@/lib/homepage-references'

/**
 * Server-rendered link list. Rendered by app/page.tsx and passed into the
 * homepage client so the hrefs are in the initial HTML.
 */
export function HomepageFeeReferences({ references }: { references: HomepageReferences }) {
  return (
    <section className="border-b border-border bg-card" aria-labelledby="homepage-fee-references">
      <div className="mx-auto site-width px-4 py-10 sm:px-6">
        <p className="editorial-eyebrow">Reference data</p>
        <h2 id="homepage-fee-references" className="mt-2 text-2xl font-bold">Fee references and latest analysis</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Category fee tables, side-by-side seller fee comparisons, the dated change log, operator guides, seller questions, and the newest analysis.
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Fee references</h3>
            <ul className="mt-3 space-y-2">
              {references.fees.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="font-semibold text-primary underline underline-offset-4">{item.label}</Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-sm font-bold uppercase tracking-widest text-muted-foreground">Guides and answers</h3>
            <ul className="mt-3 space-y-2">
              {references.reading.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="font-semibold text-primary underline underline-offset-4">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Latest analysis</h3>
            <ul className="mt-3 space-y-3">
              {references.analysis.map(article => (
                <li key={article.href}>
                  <Link href={article.href} className="font-semibold text-primary underline underline-offset-4">{article.label}</Link>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    <time dateTime={article.date}>{article.dateLabel}</time>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
