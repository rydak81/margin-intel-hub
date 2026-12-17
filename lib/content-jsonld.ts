/**
 * JSON-LD for published analysis articles and answer pages.
 *
 * Dates, headlines, descriptions and FAQ text are copied from the page's own
 * fields. Nothing here invents a date or rewrites visible answer text.
 * The publisher is the same Organization as the root layout (`@id`), with the
 * name and the logo already published from /public/icon-192.png.
 */
import type { AnalysisArticle } from '@/lib/analysis/types'
import { jsonLdScriptJson } from '@/lib/json-ld-script'
import { ORGANIZATION_ID, SITE_URL, organizationJsonLd } from '@/lib/site-jsonld'

export { jsonLdScriptJson }

/** Logo file in /public. Same asset the site-wide Organization node uses. */
export const PUBLISHER_LOGO_PATH = '/icon-192.png'

/** Publisher node for Article. Same `@id` as the layout Organization, with name and logo. */
export function contentPublisher() {
  const org = organizationJsonLd()
  return {
    '@type': 'Organization' as const,
    '@id': ORGANIZATION_ID,
    name: org.name,
    url: SITE_URL,
    logo: org.logo,
  }
}

export function breadcrumbJsonLd(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList' as const,
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem' as const,
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  }
}

/** Absolute apex canonical for an analysis article. */
export function analysisCanonicalUrl(slug: string): string {
  return `${SITE_URL}/intelligence/analysis/${slug}`
}

/**
 * Article + BreadcrumbList for /intelligence/analysis/[slug].
 * The trail matches the visible nav: Home, Intelligence, Analysis, the piece.
 * That includes Home, Analysis and the article.
 */
export function analysisArticleJsonLd(article: AnalysisArticle): Record<string, unknown>[] {
  const url = analysisCanonicalUrl(article.slug)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.headline,
      description: article.metaDescription,
      datePublished: article.publishedOn,
      dateModified: article.updatedOn,
      keywords: article.tags.join(', '),
      url,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'MarketplaceBeta', url: `${SITE_URL}/about` },
      publisher: contentPublisher(),
    },
    breadcrumbJsonLd([
      { name: 'Home', item: SITE_URL },
      { name: 'Intelligence', item: `${SITE_URL}/intelligence` },
      { name: 'Analysis', item: `${SITE_URL}/intelligence/analysis` },
      { name: article.seoTitle, item: url },
    ]),
  ]
}

/** Absolute apex canonical for an answer page. */
export function answerCanonicalUrl(slug: string): string {
  return `${SITE_URL}/answers/${slug}`
}

/**
 * FAQPage + BreadcrumbList for /answers/[slug].
 * The accepted answer text is `directAnswer`, the paragraph rendered on the page.
 * Breadcrumb: Home > Answers > this page.
 */
export function answerPageJsonLd(page: { slug: string; question: string; directAnswer: string; faqs?: { question: string; answer: string }[] }) {
  const url = answerCanonicalUrl(page.slug)
  return [
    breadcrumbJsonLd([
      { name: 'Home', item: SITE_URL },
      { name: 'Answers', item: `${SITE_URL}/answers` },
      { name: page.question, item: url },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage' as const,
      mainEntity: [
        {
          '@type': 'Question' as const,
          name: page.question,
          acceptedAnswer: { '@type': 'Answer' as const, text: page.directAnswer },
        },
        ...(page.faqs ?? []).map(item => ({
          '@type': 'Question' as const,
          name: item.question,
          acceptedAnswer: { '@type': 'Answer' as const, text: item.answer },
        })),
      ],
    },
  ]
}
