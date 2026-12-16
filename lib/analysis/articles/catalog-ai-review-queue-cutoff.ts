import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "catalog-ai-review-queue-cutoff",
  "seoTitle": "Can your catalog review queue clear before cutoff?",
  "metaDescription": "Replay two catalog queues with the same automation rate. A SQLite worksheet shows which listing decisions are still waiting when the upload closes.",
  "headline": "Your listing agent routes 80% automatically. Will the catalog make cutoff?",
  "dek": "A catalog team can budget enough review slots for the day and still miss its upload. Replay the arrival times of the exceptions to see why.",
  "publishedOn": "2026-12-16",
  "updatedOn": "2026-12-16",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Ecommerce AI",
    "Catalog operations",
    "Human review"
  ],
  "takeaway": "Before increasing the share of listings an agent can release, replay one upload window with timestamped holds and the review capacity actually available after each hold arrives.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "question",
      "title": "When do the difficult listings arrive?",
      "paragraphs": [
        "[NVIDIA’s December 15 decision-model announcement](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/) describes routing a request to a larger model or escalating it to a person. For a catalog manager, escalation creates a second scheduling problem. A reviewer available at noon cannot resolve a conflict that first appears in the final supplier file at 3 p.m.",
        "Consider a hypothetical retailer staging four hourly batches of ten listing changes. A routing rule holds conflicting pack counts for a reviewer and sends the rest forward. Each batch arrives at the start of its hour. One reviewer can close two cases before the next batch. The upload closes at the end of hour four. Assume an empty starting queue, equal handling times and no reopened cases."
      ]
    },
    {
      "id": "replay",
      "title": "Move the same eight holds to the last batch",
      "paragraphs": [
        "Both schedules send 32 of 40 changes forward automatically and reserve eight reviewer slots. In the steady schedule, each hour uses both slots. In the late schedule, the first six slots expire before the first conflict arrives. The reviewer closes two cases in the final hour and six are still waiting."
      ],
      "table": {
        "caption": "Synthetic replay. Counts are listing changes or review cases within one four-hour upload window.",
        "headings": [
          "Schedule",
          "Holds by hour",
          "Routed automatically",
          "Reviewed by cutoff",
          "Pending at cutoff"
        ],
        "rows": [
          [
            "Steady",
            "2, 2, 2, 2",
            "32 of 40",
            "8 of 8",
            "0"
          ],
          [
            "Late supplier file",
            "0, 0, 0, 8",
            "32 of 40",
            "2 of 8",
            "6"
          ]
        ]
      }
    },
    {
      "id": "decision",
      "title": "Choose the intervention from the queue",
      "paragraphs": [
        "In the late case, adding a third slot in every hour clears just one additional case by cutoff. Moving the supplier file earlier can make existing slots usable, provided the file is complete and earlier review results stay valid. If timing is fixed, compare staffing the final hour with carrying the six unresolved changes into the next upload. Keep the prior approved pack count in place until the conflict is resolved.",
        "Track two different failures. A correctly held listing can miss its deadline, and an automatically routed listing can carry a wrong pack count. Clearing the queue by loosening the rule can hide the second failure. Sample the automatic decisions against the source record and record the reviewer’s correction separately."
      ]
    },
    {
      "id": "worksheet",
      "title": "Replay one real upload window",
      "paragraphs": [
        "Run the [SQLite queue worksheet](/research/catalog-review-queue-2026-12-16.sql). For each interval enter submitted changes, new holds and the number a reviewer could finish. Carry unfinished cases forward. Leave a missing staffing record unknown and rerun with explicit capacity assumptions. Counting missing capacity as available silently clears cases.",
        "Use shorter intervals if most holds arrive near the end of an hour. Log arrival, first review, resolution and upload cutoff by listing revision. Count reopened cases separately and split long investigations from quick checks. For proposed price changes surfaced by the [MarketplaceBeta repricer](/tools/repricer), the same ledger can track which recommendations still need approval."
      ]
    },
    {
      "id": "method",
      "title": "Scope and reuse",
      "paragraphs": [
        "The December 16 MarketplaceBeta research brief (12:05 UTC cutoff) prompted this scheduling test. The SQLite replay uses two complete synthetic schedules with known inputs for every hour. No model, seller records or reviewer performance were tested. The example measures pending work at cutoff and supplies no estimate of routing accuracy or labor savings.",
        "To reuse the worksheet, cite MarketplaceBeta Research, December 16, 2026 and this article’s canonical URL. Preserve the synthetic label until you substitute observed arrivals and capacity."
      ]
    }
  ],
  "sources": [
    {
      "label": "NVIDIA decision-model announcement",
      "href": "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/",
      "context": "Published December 15, 2026. Describes escalation as a routing decision."
    },
    {
      "label": "Download the SQLite queue worksheet",
      "href": "/research/catalog-review-queue-2026-12-16.sql",
      "context": "December 16, 2026. Original synthetic fixture."
    }
  ]
} satisfies AnalysisArticle
