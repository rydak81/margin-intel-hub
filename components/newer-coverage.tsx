import { NewerCoverageLink } from '@/components/newer-coverage-link'
import { BriefSignupLink } from '@/components/brief-signup-link'
import { ANALYSIS_ARTICLES, type AnalysisArticle } from '@/lib/analysis'
import { newerCoverageLinks } from '@/lib/newer-coverage'

/** Compact pointer to later published pages, plus the existing Daily Brief signup. */
export function NewerCoverage({ article }: { article: AnalysisArticle }) {
  if (!article.newerCoverage?.length) return null
  const links = newerCoverageLinks(article, ANALYSIS_ARTICLES)
  return (
    <aside aria-labelledby="newer-coverage-label" className="mt-5 rounded-xl border border-border bg-secondary/40 p-4">
      <p id="newer-coverage-label" className="text-sm font-bold">Newer coverage</p>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map(link => (
          <li key={link.href}>
            <NewerCoverageLink href={link.href}>{link.title}</NewerCoverageLink>
          </li>
        ))}
      </ul>
      <BriefSignupLink source={article.newsletterSource} className="mt-4 inline-block text-sm font-bold text-primary underline">Subscribe free</BriefSignupLink>
    </aside>
  )
}
