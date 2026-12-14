import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "catalog-ai-request-pricing-threshold",
  "seoTitle": "How to budget AI catalog jobs across a token price break",
  "metaDescription": "Two catalog batches use the same tokens but cost $4.72 and $7.22. Run the worksheet to see which request crosses the price break and what to log.",
  "headline": "The average catalog request fits the budget. Which one crosses the price break?",
  "dek": "A catalog team can forecast the total number of tokens correctly and still underbudget the job. A two-request worksheet shows where the extra charge comes from.",
  "publishedOn": "2026-12-12",
  "updatedOn": "2026-12-12",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "AI pricing",
    "Catalog operations",
    "Ecommerce AI"
  ],
  "takeaway": "Price each request at its own input length before adding up a catalog job. Keep the item evidence together when testing a cheaper grouping.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "invoice",
      "title": "One large family of variants can change the bill",
      "paragraphs": [
        "Imagine a team checking supplier copy against product specifications before refreshing its listings. It groups the work by product family so the reviewer can see which dimensions and accessories belong to each variant. The spreadsheet budgets 270,000 input tokens per request. One family needs much more supporting material than the other. Does the average still give the team a usable cost estimate?",
        "[OpenAI’s GPT‑6.3 Astra model reference](https://developers.openai.com/api/docs/models/gpt-6.3-astra) lists a break above 272,000 input tokens. At Standard text rates, a million uncached input tokens costs $8 through that boundary and $16 above it. Billed output goes from $40 to $60 per million. When a request crosses the line, the higher rates apply to the whole request, including its output."
      ]
    },
    {
      "id": "matched",
      "title": "Hold the token totals fixed and change only their distribution",
      "paragraphs": [
        "Both hypothetical batches below use 540,000 uncached input tokens and 10,000 billed output tokens. Each has two requests, each producing 5,000 billed output tokens. We price each call separately, then sum. A spreadsheet using the average request size assigns the lower rates to both batches."
      ],
      "table": {
        "caption": "Illustrative Standard text charges in USD, calculated using rates read December 12, 2026.",
        "headings": [
          "Batch",
          "Input tokens per request",
          "Cost per request",
          "Batch total",
          "Budget from average size"
        ],
        "rows": [
          [
            "Even split",
            "270,000 + 270,000",
            "$2.36 + $2.36",
            "$4.72",
            "$4.72"
          ],
          [
            "Uneven split",
            "240,000 + 300,000",
            "$2.12 + $5.10",
            "$7.22",
            "$4.72"
          ]
        ]
      }
    },
    {
      "id": "explain",
      "title": "Trace the $2.50 difference to one request",
      "paragraphs": [
        "At the lower rates, the 300,000-input request would appear to cost $2.60. At its actual tier the input costs $4.80 and the output costs $0.30. Of the $2.50 budget gap, $2.40 comes from repricing all its input and $0.10 from repricing its output. Counting only the 28,000 input tokens above the line misses both effects.",
        "The [SQLite worksheet](/research/catalog-request-pricing-2026-12-12.sql) also checks the boundary itself. Set input to exactly 272,000, then add one token while keeping the output fixed. That pair is a useful regression test for a budgeting tool. Leave rounding until after summing the requests."
      ]
    },
    {
      "id": "workflow",
      "title": "What to change in a catalog pilot",
      "paragraphs": [
        "Keep one ledger row per API attempt. Record the job, product family, model, processing tier, input tokens by billing class, billed output and whether a reviewer accepted the resulting item records. Link retries to the original job so a failed attempt stays in its cost. Flag a missing usage record for reconciliation before quoting a cost per accepted item.",
        "If a long request contains the same boilerplate for every SKU, try passing the shared specification once and keeping a variant-to-specification lookup. If splitting would separate a pack count from its unit of measure, keep the family together. Replay both layouts against the same approved item records. Check variant identity, pack quantity and included accessories before drawing any conclusion about which layout to use.",
        "Use [MarketplaceBeta’s agent evaluation worksheet](/intelligence/analysis/ecommerce-ai-agent-evaluation-final-state-cost) to track the cost attached to accepted item records. If a cheaper batch needs a second pass, carry the cost of both attempts into that comparison."
      ]
    },
    {
      "id": "method",
      "title": "Method, limits and reuse",
      "paragraphs": [
        "MarketplaceBeta’s December 12 research brief, cut off at 12:24 UTC, identified the tier change as a budgeting question. We checked the model reference directly on December 12. It gives the rate schedule without an effective date. Our worksheet pairs two invented batches, with complete token counts for all four requests. The separate boundary test is excluded from both batch totals.",
        "All amounts are illustrative USD charges for uncached Standard text. The worksheet excludes caching, other processing tiers, tools, media, retries, taxes and labor. It does not measure a live catalog job, the quality of a split request or a seller’s savings. When reusing it, cite MarketplaceBeta Research, the article date and the rate-card link, and retain the hypothetical label."
      ]
    }
  ],
  "sources": [
    {
      "label": "OpenAI model reference for GPT‑6.3 Astra",
      "href": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "context": "Undated rate card, checked December 12, 2026. Standard text pricing and the whole-request input boundary."
    },
    {
      "label": "Download the request-pricing worksheet",
      "href": "/research/catalog-request-pricing-2026-12-12.sql",
      "context": "MarketplaceBeta Research, December 12, 2026. Four synthetic requests and two independent boundary checks."
    }
  ]
} satisfies AnalysisArticle
