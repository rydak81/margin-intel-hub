import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "catalog-ai-review-queue-cutoff",
  "seoTitle": "Can your catalog review queue clear before cutoff?",
  "metaDescription": "Explore 165 tested catalog schedules, then give your AI assistant a working replay, example input and acceptance tests for your own upload cutoff.",
  "headline": "Your listing agent routes 80% automatically. Will the catalog make cutoff?",
  "dek": "We replayed every way eight exceptions could arrive across four supplier batches. The same staff and automation rate cleared the queue in 55 of 165 schedules. Here is how to run the test on your next upload.",
  "publishedOn": "2026-12-16",
  "updatedOn": "2026-12-16",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "6 min",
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
      "id": "experiment",
      "title": "What happens between the two extremes?",
      "paragraphs": [
        "Imagine the supplier changes a drill listing from a single tool to a two-pack. The carton manifest still says one. Your agent holds the revision. That is the right call, but the catalog lead still needs to know whether someone can check the carton before the upload closes.",
        "We kept the forty submissions, eight holds and four two-slot review periods fixed, then ran every possible allocation of those holds across the four hours. A Python implementation and the original SQLite replay agreed on all 660 end-of-hour balances. Fifty-five schedules closed with an empty queue. In the other 110, at least one listing missed cutoff. These are counts of possible schedules. Your supplier’s delivery pattern determines which ones matter in practice."
      ],
      "figure": {
        "src": "/research/catalog-queue/cutoff.svg",
        "alt": "Schedules by cases pending at cutoff: zero, 55 schedules; one, 33; two, 42; three, 19; four, 12; five, 3; six, 1.",
        "caption": "Each schedule appears once. Every schedule has the same 80% automatic routing rate and eight review slots."
      }
    },
    {
      "id": "decision",
      "title": "Choose the intervention from the queue",
      "paragraphs": [
        "Suppose the late supplier file is the one you actually receive. Moving two early slots into the last hour leaves four cases pending instead of six, at the same total capacity. Having the supplier submit the eight exceptions one hour earlier also leaves four pending. Adding a third reviewer slot in every hour costs four extra slots and still leaves five pending. Ask the supplier about file timing before buying another shift.",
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
      "id": "agent",
      "title": "Build a cutoff assistant for your next upload",
      "paragraphs": [
        "Give a code-capable assistant the [build prompt](/research/catalog-queue/build-prompt.txt), [example input](/research/catalog-queue/example.json) and [Python replay](/research/catalog-queue/replay.py). Start with the example. The assistant should return six pending cases, identify three hours of unused capacity, and reproduce both four-pending interventions. An assistant that carries idle capacity into a later hour fails the test.",
        "For a pilot, the catalog lead exports timestamps and outcomes for one completed upload. The staffing owner supplies capacity by interval, including breaks. Use anonymous revision keys to remove retries. Choose intervals short enough to preserve the order of arrivals and reviews. Run the assistant beside the next upload and compare its predicted backlog with the actual unresolved revisions. If the gap concentrates in one hour, check task duration and within-hour arrival times before changing the routing rule.",
        "For a spending decision, enter the incremental staffing cost and count the extra revisions actually cleared. Compare cost per additional on-time revision across options. Attach gross margin only when an order can be linked to the affected revision and you have a defensible baseline. A cleared revision alone earns no dollar credit."
      ]
    },
    {
      "id": "method",
      "title": "Scope and reuse",
      "paragraphs": [
        "The synthetic experiment starts empty, gives each case the same review time and ends after four hours. Reopened cases and varying review times belong in a separate replay. The December 16 research brief supplied the question. The [distribution in JSON](/research/catalog-queue/results.json) and [cross-check script](/research/catalog-queue/check.py) reproduce the figure with the original SQL. Cite MarketplaceBeta Research, December 16, 2026 and the canonical article URL when reusing it."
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
