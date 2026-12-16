/**
 * The MarketplaceBeta MCP server.
 *
 * Remote Model Context Protocol endpoint at /api/mcp (streamable HTTP),
 * so anyone can point Claude, Cursor, or their own agent at the
 * MarketplaceBeta database: the fee tables, the graded forecast ledger,
 * the Marketplace Pressure Index, the analysis catalog, the analyst log
 * and a bounded archive search.
 *
 * Read-only by construction: every tool wraps a function in
 * lib/mcp-tools.ts, where the fixed projections and caps live (see
 * docs/data-access.md for the access rules). Stateless streamable HTTP
 * only — no SSE session store — so it runs on a plain serverless
 * function.
 */
import { createMcpHandler } from 'mcp-handler'
import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import {
  listMarketplaces,
  getFeeSchedule,
  estimateFees,
  getForecastLedger,
  getPressureIndex,
  getAnalysisIndex,
  getAnalysisArticle,
  getAnalystLog,
  searchNews,
  NEWS_SEARCH_MAX,
  type NewsDb,
} from '@/lib/mcp-tools'

export const maxDuration = 60

const asText = (value: unknown) => ({ content: [{ type: 'text' as const, text: JSON.stringify(value, null, 2) }] })

function newsDb(): NewsDb | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key) as unknown as NewsDb
}

const handler = createMcpHandler(
  (server) => {
    server.tool(
      'list_marketplaces',
      'The marketplaces MarketplaceBeta tracks fee schedules for, with the date each schedule was last verified against the official source.',
      {},
      async () => asText(listMarketplaces()),
    )
    server.tool(
      'get_fee_schedule',
      'The maintained fee table for one marketplace (amazon, walmart, ebay, etsy, tiktok-shop): referral/commission rates per category, tiered schedules, minimum fees. Optionally filter to one category slug.',
      { marketplace: z.string(), category: z.string().optional() },
      async ({ marketplace, category }) => asText(getFeeSchedule(marketplace, category)),
    )
    server.tool(
      'estimate_fees',
      'Full fee breakdown for a sale: referral fee (honoring tiered schedules), per-order and payment processing fees, net proceeds, profit, margin, take rate and break-even price. Same engine as the site calculator.',
      {
        marketplace: z.string(),
        category: z.string(),
        salePrice: z.number().positive().max(100000),
        unitCost: z.number().min(0).optional(),
        shippingCost: z.number().min(0).optional(),
        buyerShipping: z.number().min(0).optional(),
      },
      async (input) => asText(estimateFees(input)),
    )
    server.tool(
      'get_forecast_ledger',
      "MarketplaceBeta's public forecast ledger: dated, pre-registered marketplace forecasts graded hit/partial/miss/unresolvable in public, with the analyst agent's latest indicator read on each open forecast.",
      {},
      async () => asText(await getForecastLedger()),
    )
    server.tool(
      'get_pressure_index',
      'The Marketplace Pressure Index: which platforms and topics are generating unusual news volume right now versus their trailing baseline.',
      {},
      async () => asText(await getPressureIndex()),
    )
    server.tool(
      'get_analysis_index',
      'The catalog of original analysis articles: slug, headline, publication date, dek and the operator decision each piece is about.',
      {},
      async () => asText(getAnalysisIndex()),
    )
    server.tool(
      'get_analysis_article',
      'One original analysis article by slug: the full body (capped), its takeaway, and its dated primary sources.',
      { slug: z.string() },
      async ({ slug }) => asText(getAnalysisArticle(slug)),
    )
    server.tool(
      'get_analyst_log',
      "The resident analyst agent's latest run: its assessment of the day's coverage and its public watchlist.",
      {},
      async () => asText(await getAnalystLog()),
    )
    server.tool(
      'search_news',
      `Search the classified marketplace-news archive by title. Returns at most ${NEWS_SEARCH_MAX} matches with title, source, date, category and summary. Bounded by design: no pagination or bulk export.`,
      { query: z.string().min(2).max(120), limit: z.number().int().min(1).max(NEWS_SEARCH_MAX).optional() },
      async ({ query, limit }) => {
        const db = newsDb()
        if (!db) return asText({ error: 'The archive is not available right now.' })
        return asText(await searchNews(db, query, limit))
      },
    )
  },
  {
    serverInfo: { name: 'marketplacebeta', version: '1.0.0' },
  },
  {
    basePath: '/api',
    disableSse: true,
    verboseLogs: false,
    maxDuration: 60,
  },
)

export { handler as GET, handler as POST }
