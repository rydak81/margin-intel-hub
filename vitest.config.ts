import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('.', import.meta.url))
export default defineConfig({
  resolve: {
    alias: [
      { find: '@/lib/analysis/load-articles', replacement: fileURLToPath(new URL('./lib/analysis/load-articles.vitest.ts', import.meta.url)) },
      { find: '@', replacement: root },
    ],
  },
  test: { include: ['lib/intel-feed-retirement.test.ts', 'lib/ai-news.test.ts', 'components/ai-playbook-library.test.tsx', 'lib/ai-hub.test.ts', 'lib/newsletter-unsubscribe.test.ts', 'lib/revenue-plumbing.test.ts', 'lib/brief-schedule.test.ts', 'lib/brief-sponsor-schedule.test.ts', 'lib/dossier-sponsor.test.ts', 'lib/newsletter-source.test.ts', 'lib/brief-cta.test.ts', 'lib/brief-cta-sitewide.test.ts', 'components/brief-signup-link.test.tsx', 'lib/sponsor-inquiry.test.ts', 'lib/email.test.ts', 'components/sponsor-inquiry-form.test.tsx', 'lib/sale-fee-pages.test.ts', 'lib/seo-indexing.test.ts', 'lib/aeo-citability.test.ts', 'lib/seo-pages.test.ts', 'lib/sitemap.test.ts', 'lib/sitemap-lastmod.test.ts', 'lib/content-dates.test.ts', 'lib/paid-offer.test.ts', 'lib/affiliate-status.test.tsx', 'components/sponsored-tool-listing.test.tsx', 'components/share-buttons.test.tsx', 'lib/intelligence-keeps-score.test.ts', 'lib/analyst.test.ts', 'lib/answers.test.ts', 'lib/analytics-event.test.tsx', 'lib/analysis.test.ts', 'lib/homepage-latest.test.ts', 'lib/analysis-metadata.test.ts', 'lib/research-publication.test.ts', 'lib/analysis-faq.test.ts', 'lib/fee-by-price.test.ts', 'lib/profit-calculator-fees.test.ts', 'lib/pressure-index.test.ts', 'lib/news-pipeline-helpers.test.ts', 'lib/news-backfill.test.ts', 'lib/news-backfill-route.test.ts', 'lib/news-classification-backfill.test.ts', 'lib/news-marketplaces.test.ts', 'lib/related-links.test.ts', 'lib/signup-paths.test.ts', 'components/newsletter-signup-form.test.tsx', 'lib/fee-faq.test.ts', 'lib/indexnow-submit.test.ts', 'lib/ai-related.test.ts', 'lib/holiday-hub.test.ts', 'lib/mcp-tools.test.ts', 'lib/sale-fee-related.test.ts', 'lib/crawl-seo.test.ts', 'lib/upcoming-fees.test.ts', 'lib/site-retention.test.ts'], environment: 'node' },
})

