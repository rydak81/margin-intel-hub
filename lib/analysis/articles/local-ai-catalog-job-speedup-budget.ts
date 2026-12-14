import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "local-ai-catalog-job-speedup-budget",
  "seoTitle": "How Much Could Faster AI Speed Up a Catalog Job?",
  "metaDescription": "Use a timing worksheet to see whether faster token generation can meet your catalog workflow target before testing new hardware or models.",
  "headline": "Before buying faster inference, time the part of the catalog job it can change",
  "dek": "A model that writes twice as fast can cut a minute-long job by three seconds or eighteen. The difference is visible in the original job trace.",
  "publishedOn": "2026-12-04",
  "updatedOn": "2026-12-04",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Catalog operations",
    "AI evaluation",
    "Local inference"
  ],
  "takeaway": "If the goal is a 20% shorter serial job and the proposed change doubles only output speed, generating output must account for at least 40% of the original elapsed time.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "scope",
      "title": "A throughput benchmark leaves part of the clock running",
      "paragraphs": [
        "Consider a catalog team deciding whether to move its listing assistant to a faster local machine. The seller waits for the system to retrieve a product, process the prompt and write a draft. An editor may still have to check the variant before the record is ready. A faster decoder changes just one of those intervals.",
        "The December 4 MarketplaceBeta brief surfaced a concrete example. [Recursive’s inference-engine README](https://github.com/recursive-oss/rec) compares output throughput against llama.cpp on a 48 GB M4 Pro using four-bit Flint weights and a fixed output length. Its reported 1.4–2.6× range excludes prompt processing. The documented Mac route names supported Pro and Max chips and a minimum of 48 GB unified memory. A buyer with a base M4 and 16 GB has neither the benchmark configuration nor the stated Mac requirements. Even on supported hardware, the seller still needs an end-to-end timing budget."
      ]
    },
    {
      "id": "budget",
      "title": "How much of a minute can a faster decoder give back?",
      "paragraphs": [
        "For a fixed number of output tokens, doubling generation throughput halves the time spent generating them. In a serial job with every other stage unchanged, the saving is half the original generation time. To save twelve seconds on a sixty-second job, generation must originally take at least twenty-four seconds.",
        "The [SQLite worksheet](/research/catalog-job-latency-budget-2026-12-04.sql) applies the same hypothetical doubling to three different minute-long jobs. The inputs are invented, and the model, output length, review decision and all other stage durations are held fixed."
      ],
      "table": {
        "caption": "Hypothetical elapsed seconds per serial job, including review",
        "headings": [
          "Job",
          "Original generation",
          "Other stages",
          "New total",
          "Time saved"
        ],
        "rows": [
          [
            "Catalog lookup",
            "12 s",
            "48 s",
            "54 s",
            "6 s (10%)"
          ],
          [
            "Long description",
            "36 s",
            "24 s",
            "42 s",
            "18 s (30%)"
          ],
          [
            "Human-reviewed draft",
            "6 s",
            "54 s",
            "57 s",
            "3 s (5%)"
          ]
        ]
      },
      "bullets": [
        "Only the long description meets a 20% reduction target. The lookup spends more time retrieving records and processing the prompt. The reviewed draft spends 42 seconds in review alone.",
        "For another target, divide the desired fraction of elapsed time saved by one minus the reciprocal of the proposed speed multiplier. That gives the minimum baseline fraction generation must occupy. If the required fraction exceeds one, the target is impossible from generation alone under these assumptions."
      ]
    },
    {
      "id": "measure",
      "title": "Time a completed listing before changing the machine",
      "paragraphs": [
        "Choose one listing task and define its finish line, such as a verified catalog record ready for seller approval. On a fixed batch, record timestamps for retrieval, submission, first output, last output and final acceptance. Separate prompt processing from queue and network delays when the runtime exposes those timings. With client timestamps alone, label the interval before the first output as a combined wait. Record the output length so a shorter answer cannot masquerade as higher throughput.",
        "Use disjoint elapsed intervals. When image lookup and generation overlap, count only time that actually delays completion. A streamed draft may let review begin before generation ends. Remeasure the interval from start to acceptance for that workflow instead of adding overlapping timers. Keep failed jobs and retries in the batch, reporting completion counts alongside timings for accepted jobs.",
        "If generation occupies enough of the clock, replay the same inputs on the candidate route and compare the accepted outputs field by field. If it falls short, inspect the longest remaining delay before spending on hardware. A faster draft that changes the variant or requires more corrections can lengthen the job. Our [agent acceptance and cost guide](/intelligence/analysis/ecommerce-ai-agent-evaluation-final-state-cost) covers that second decision."
      ]
    },
    {
      "id": "methods",
      "title": "Evidence and reuse",
      "paragraphs": [
        "The internal December 4 research brief closed at 12:50 UTC. We reopened the runtime README on December 4 to check its hardware and timing scope. Its original publication date was unverified. The worksheet uses three synthetic jobs and one hypothetical speed multiplier. It excludes concurrency, changing output length, model-quality differences, and any measured seller outcomes. No local hardware test or customer trace supplied these durations.",
        "Reuse the original table and SQL with attribution to MarketplaceBeta Research, this article URL and December 4, 2026. Keep the hypothetical label on the timings and cite Recursive separately when quoting its benchmark."
      ]
    }
  ],
  "sources": [
    {
      "label": "Recursive inference engine README",
      "href": "https://github.com/recursive-oss/rec",
      "context": "Accessed December 4, 2026. Benchmark caption and Requirements section specify the tested setup and excluded prompt processing."
    },
    {
      "label": "Catalog job timing worksheet",
      "href": "/research/catalog-job-latency-budget-2026-12-04.sql",
      "context": "December 4, 2026. Original SQLite exercise with synthetic stage durations."
    }
  ]
} satisfies AnalysisArticle
