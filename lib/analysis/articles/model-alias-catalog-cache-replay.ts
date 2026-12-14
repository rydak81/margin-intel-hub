import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "model-alias-catalog-cache-replay",
  "seoTitle": "When a model alias changes, check the catalog answer cache",
  "metaDescription": "A six-case SQLite replay shows how cached listing answers can hide a pack-count error after a model update. Separate cache hits from fresh model calls.",
  "headline": "Did the new model pass your catalog test, or did the old answers?",
  "dek": "A seller can rerun every test case and still exercise the updated model on only a few of them. A six-row worksheet shows how that happens.",
  "publishedOn": "2026-12-14",
  "updatedOn": "2026-12-14",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "AI agents",
    "Catalog operations",
    "Model evaluation"
  ],
  "takeaway": "Count fresh executions separately from scored cases. Compare the old and fresh verdict for each child SKU and field before clearing an updated model for listing work.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "alias",
      "title": "A familiar name can serve a new version",
      "paragraphs": [
        "On December 14, [DeepSeek announced](https://api-docs.deepseek.com/updates/) that its Flash update was live and the API calling method and pricing stayed the same. Its [model reference](https://api-docs.deepseek.com/quick_start/pricing/) maps deepseek-flash to DeepSeek-V4.1-Flash-1214. A saved configuration containing just that alias does not identify the model behind a historical answer. The announcement gives a date without a precise rollout time.",
        "Consider a hypothetical retailer whose application saves completed catalog answers under a key built from the requested alias, prompt and product record. Repeat the request and the application can return the old answer without contacting the provider. That is convenient when serving listings. In a test of the new model, it changes what the test measures. This example concerns the retailer’s completed-answer cache, distinct from provider billing for cached input tokens."
      ]
    },
    {
      "id": "replay",
      "title": "One repaired field can hide one new error",
      "paragraphs": [
        "We assigned known answers to six fictional listing fields and fixed the old and new verdicts in advance. The old output gets the connector type wrong. The new output fixes it but turns a single unit into a multipack. Finish, mounting-hole spacing, included cable and size stay correct. Nothing about these outcomes was measured on DeepSeek.",
        "In the mixed replay, the retailer reuses saved outputs for pack quantity, finish, mounting-hole spacing and included cable. Only connector type and size get new outputs. The test therefore picks up the connector fix while retaining the old, correct pack quantity."
      ],
      "table": {
        "caption": "Six synthetic cases scored in each run. Changes are relative to the saved baseline on the same field.",
        "headings": [
          "Run",
          "Correct fields",
          "Fresh executions",
          "New errors",
          "Fixes"
        ],
        "rows": [
          [
            "Saved baseline",
            "5 of 6",
            "0",
            "—",
            "—"
          ],
          [
            "Mixed replay",
            "6 of 6",
            "2",
            "0",
            "1"
          ],
          [
            "Fresh replay",
            "5 of 6",
            "6",
            "1",
            "1"
          ]
        ]
      }
    },
    {
      "id": "decision",
      "title": "Different runs answer different release questions",
      "paragraphs": [
        "The mixed result describes what these requests would receive with these four saved answers. It tells a release reviewer nothing about how the new model handles pack quantity. When the cache entry expires or a supplier changes the product record, a fresh answer can expose the error. Even the fully fresh result looks unchanged in aggregate. Inspecting the field transitions reveals exactly which listing needs review.",
        "Run the [SQLite replay](/research/catalog-alias-cache-replay-2026-12-14.sql) and change the reuse flag for pack quantity from one to zero. The mixed run loses its perfect score even though neither model verdict has changed. The difference comes entirely from which answer the application served."
      ]
    },
    {
      "id": "audit",
      "title": "What to keep on the release worksheet",
      "paragraphs": [
        "Freeze the source record, prompt, tool configuration, expected field value and grading rule. Store the child SKU alongside its parent and identify the field. For every attempt record whether a completed answer was reused, the origin of that answer, and any model version independently documented for the call. Keep an unknown historical version explicitly unknown.",
        "Replay in an isolated evaluation cache or bypass completed-answer reuse for the trial. Preserve the operational cache. Keep a separate run with the normal cache enabled if you also need to evaluate what users receive today. Reconcile every planned case to a result, timeout or missing receipt before comparing runs.",
        "Review new errors alongside fixes. For a wrong pack quantity, hold that field for inspection even if a corrected connector cancels it out in the total. Use the [agent evaluation worksheet](/intelligence/analysis/ecommerce-ai-agent-evaluation-final-state-cost) to check the resulting listing and record the cost of accepted work."
      ]
    },
    {
      "id": "method",
      "title": "Scope and reuse",
      "paragraphs": [
        "MarketplaceBeta’s December 14 research brief, cutoff 12:57 UTC, identified the alias update. We checked DeepSeek’s announcement and its undated reference on December 14, then ran the synthetic worksheet in SQLite. All six planned cases have both verdicts. The exercise excludes retries, missing labels, provider-side caching, latency and production outcomes.",
        "The cache keys, hit pattern and errors are illustrative. They establish how a test can mislead, without estimating how often it happens. Cite MarketplaceBeta Research, the canonical article URL and December 14, 2026 when reusing the worksheet. Retain the synthetic label."
      ]
    }
  ],
  "sources": [
    {
      "label": "DeepSeek change log",
      "href": "https://api-docs.deepseek.com/updates/",
      "context": "December 14, 2026 entry announcing the Flash update."
    },
    {
      "label": "DeepSeek model reference",
      "href": "https://api-docs.deepseek.com/quick_start/pricing/",
      "context": "Undated mapping of API name to version, checked December 14, 2026."
    },
    {
      "label": "SQLite cache replay",
      "href": "/research/catalog-alias-cache-replay-2026-12-14.sql",
      "context": "Original synthetic example, December 14, 2026."
    }
  ]
} satisfies AnalysisArticle
