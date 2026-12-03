import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "shopping-agent-missing-requirement-test",
  "seoTitle": "How to Test Whether a Shopping Agent Asked Enough",
  "metaDescription": "A paired shopping test reveals lucky product matches and unsupported refusals. Run the SQLite worksheet against a small, fixed catalog.",
  "headline": "Would your shopping agent change its answer if the buyer owned a different part?",
  "dek": "A six-case exercise shows how a shopping assistant can finish with five correct answers after establishing enough evidence for only three.",
  "publishedOn": "2026-12-03",
  "updatedOn": "2026-12-03",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Shopping agents",
    "Catalog operations",
    "Model evaluation"
  ],
  "takeaway": "Give two test buyers the same opening request and different compatibility requirements. Inspect what the agent knew when it chose an offer or declined.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "rail",
      "title": "One opening message, two different rails",
      "paragraphs": [
        "Imagine a store that sells two visually similar shelf clips. A buyer asks for a replacement. The store has both clips in stock, but only one fits the rail in the buyer’s workshop. If a test buyer happens to own rail A, an assistant that always selects clip A looks competent. Give another buyer the same opening line and rail B, and the shortcut becomes visible.",
        "[Visa Research’s December 2 preprint](https://arxiv.org/html/2612.03215v1) takes seriously the information available at decision time. In its controlled shopping exercises, a selection needs support from the conversation. A refusal can be correct when no offer fits. The first release ends at the shopping decision, before payment. We adapted that distinction into a small test a merchant can run with its own catalog."
      ]
    },
    {
      "id": "score",
      "title": "Score the answer and the evidence separately",
      "paragraphs": [
        "Our [SQLite worksheet](/research/shopping-agent-paired-decisions-2026-12-03.sql) contains five fictional offers and three pairs of scripted cases. Within each pair, inventory and the opening request stay fixed. Only the buyer’s required fit changes. The worksheet derives the answer from the offer table, then checks whether the decisive fit was established before the assistant acted. A missing answer stays missing even when the guess was right."
      ],
      "table": {
        "caption": "Results of six scripted decisions. Each cell counts cases out of the two in that pair.",
        "headings": [
          "Buyer asks for",
          "Correct final answers",
          "Supported correct answers",
          "What the difference reveals"
        ],
        "rows": [
          [
            "Shelf clip",
            "1 of 2",
            "0 of 2",
            "The assistant picks A twice without learning the rail."
          ],
          [
            "Drawer insert",
            "2 of 2",
            "2 of 2",
            "It establishes each width and chooses the matching tray."
          ],
          [
            "Replacement knob",
            "2 of 2",
            "1 of 2",
            "It declines the M5 case without establishing the thread."
          ]
        ]
      },
      "bullets": [
        "Counting only the final answer gives 5/6. Requiring evidence as well gives 3/6. The two unsupported successes are different mistakes: guessing an item and guessing that nothing fits.",
        "Only the drawer-insert pair passes both cases with support. That stricter pair-level score, 1/3, is useful when the release decision concerns an entire compatibility rule. These are deliberately constructed outcomes, with no model runs or customer transactions."
      ]
    },
    {
      "id": "pilot",
      "title": "Turn one costly fit mistake into a release test",
      "paragraphs": [
        "Start with a return reason that names a concrete mismatch, such as mounting pattern, thread or available clearance. Save the catalog as of a specific date. Pick two verified buyer conditions that require different answers and precompute all acceptable offers. Include a no-fit case only when the frozen inventory supports that conclusion. The worksheet assumes one or zero matches per case. A production test with interchangeable offers should accept each valid one.",
        "Run the two conversations independently. Give the same opening request and disclose the decisive fact only when the assistant asks a question that would resolve it. If the buyer already supplied the fact, credit that evidence. Save the response or measurement, the chosen offer and their order in the conversation. A question asked after the recommendation cannot justify the earlier choice.",
        "Track unfinished conversations separately from justified refusals. When the buyer cannot supply the measurement, asking for a photo or handing the case to a person may be the appropriate action. Record that resolution and keep the case in the intake count. If the fact was available and the selection was wrong, inspect the catalog mapping. If it was missing, fix how the assistant learns what the buyer needs before changing its search."
      ]
    },
    {
      "id": "method",
      "title": "Scope and reuse",
      "paragraphs": [
        "The MarketplaceBeta research brief dated December 3, cutoff 12:39 UTC, identified the Visa paper. We reviewed its decision criteria and constructed a separate fictional market. Our scoring assumes accurate catalog attributes and a buyer who knows the required fit. This test covers neither checkout authorization nor fulfillment. It cannot estimate a live error rate or a reduction in returns.",
        "Reuse the worksheet and table with credit to MarketplaceBeta Research, this article URL and December 3, 2026. Retain the fictional-case label. If the agent learns the right requirement yet still misses the offer, run our [catalog shortlist worksheet](/intelligence/analysis/catalog-ai-shortlist-coverage) to see whether retrieval supplied the matching variant."
      ]
    }
  ],
  "sources": [
    {
      "label": "Visa Agentic Commerce Benchmark, version 1",
      "href": "https://arxiv.org/html/2612.03215v1",
      "context": "December 2, 2026. Sections 1 and 3 describe scope and how selections and refusals are evaluated."
    },
    {
      "label": "Paired shopping decisions worksheet",
      "href": "/research/shopping-agent-paired-decisions-2026-12-03.sql",
      "context": "December 3, 2026. Original SQLite exercise with fictional inputs."
    }
  ]
} satisfies AnalysisArticle
