/**
 * Shape of an original analysis article. Article modules import this type only,
 * so loading the catalog does not cycle back through the article files.
 */

export interface AnalysisSection {
  id: string
  title: string
  /** Plain text with optional [label](href) links. */
  paragraphs: string[]
  figure?: { src: string; alt: string; caption: string }
  bullets?: string[]
  table?: { caption: string; headings: string[]; rows: string[][] }
}

export interface AnalysisArticle {
  slug: string
  /** <title> and og:title, under 60 characters. */
  seoTitle: string
  /** Meta description, under 155 characters. */
  metaDescription: string
  headline: string
  dek: string
  /** ISO date, YYYY-MM-DD. */
  publishedOn: string
  updatedOn: string
  author: string
  /** Automated articles use the brief AI-assisted disclosure. Omit only when a person reviewed the piece. */
  reviewMode?: 'automated'
  readTime: string
  tags: string[]
  /** The one decision this piece is about, shown in a callout above the body. */
  takeaway: string
  /** Forecast ids from lib/forecasts.ts that this piece tracks. */
  forecastIds: string[]
  /** Allowlisted newsletter attribution key (see lib/newsletter-source.ts). */
  newsletterSource: `campaign_${string}`
  /**
   * Other already-published pages that should replace this piece for a current reader.
   * Each entry is an analysis slug or a site path such as `/fees/amazon/holiday-peak-2026`.
   */
  newerCoverage?: string[]
  sections: AnalysisSection[]
  sources: { label: string; href: string; context: string }[]
}
