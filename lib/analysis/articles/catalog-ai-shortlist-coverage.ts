import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "catalog-ai-shortlist-coverage",
  "seoTitle": "How to Evaluate an AI Product-Matching Shortlist",
  "metaDescription": "Use a runnable catalog-matching worksheet to distinguish missing variants from bad selections and decide which part of a photo-listing workflow to fix.",
  "headline": "Was the right drill even on the shortlist?",
  "dek": "A photo-listing assistant can pick the best available match and still list the wrong item. A small catalog exercise shows how to tell which part of the workflow failed.",
  "publishedOn": "2026-11-30",
  "updatedOn": "2026-11-30",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "AI agents",
    "catalog operations",
    "model evaluation"
  ],
  "takeaway": "Save the exact options shown for each item. When the verified variant was missing, fix candidate retrieval before spending money on a better selector.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "shortlist",
      "title": "A drill body and a drill kit can share a photograph",
      "paragraphs": [
        "Imagine a seller photographing a bare drill. The catalog search returns two kits with different batteries. A model can inspect both options carefully and still give the listing a battery the seller never supplied. Better selection cannot recover an option the search already discarded.",
        "The [LightDecision-1 paper](https://arxiv.org/abs/2611.37375), submitted November 27, describes a multimodal model that scores supplied options in a single forward pass. That interface prompted a narrower question for our research desk. Before comparing selectors for a resale catalog, how often does the catalog search give any selector a chance to succeed?",
        "We built a [runnable SQLite worksheet](/research/catalog-shortlist-2026-11-30.sql) with eight fictional intake items and one verified variant per item. Each shortlist contains two candidates. The worksheet treats the first candidate as the recorded pick. It uses no model output, seller photos or transaction records."
      ]
    },
    {
      "id": "results",
      "title": "The denominator changes the diagnosis",
      "paragraphs": [
        "In the fixture, the correct variant appears on six shortlists. Five picks are correct. A test that drops the two shortlists missing the answer reports 83.3% accuracy. A seller receiving all eight drafts gets five exact matches, or 62.5%. Those figures describe the same picks."
      ],
      "table": {
        "caption": "Exact-variant matching in a synthetic eight-item cohort, tested November 30, 2026",
        "headings": [
          "Question",
          "Count",
          "Result"
        ],
        "rows": [
          [
            "Did retrieval offer the verified variant?",
            "6 of 8 items",
            "75.0%"
          ],
          [
            "When offered, did the selector choose it?",
            "5 of 6 covered items",
            "83.3%"
          ],
          [
            "Did the workflow deliver an exact match?",
            "5 of 8 items",
            "62.5%"
          ]
        ]
      },
      "bullets": [
        "The drill body and charger are retrieval misses. The supplied candidates omit the bare tool and the UK charger. Reordering those candidates leaves both misses in place.",
        "The metric socket is a selection miss. The metric option was present, but the recorded pick was the inch variant. A better selector could recover this case. Even perfect selection on the unchanged shortlists tops out at six correct matches out of eight."
      ]
    },
    {
      "id": "pilot",
      "title": "Build a test set before choosing a model",
      "paragraphs": [
        "Freeze a catalog version and a dated batch of intake photos. Include ordinary items alongside near-identical variants. Establish the exact variant from independent evidence such as a readable model plate and an inventory of what is in the box. Where the evidence cannot distinguish two variants, record unresolved identity and ask for the missing photo. Report that count alongside the scored cohort.",
        "For each adjudicated item, save the verified variant, ordered candidate IDs, selected ID and action taken before seller review. Keep the original pick when the seller corrects it. Compare candidate generators on the same items, then compare selectors on identical saved lists. A generator that returns the entire catalog can achieve high coverage while making selection impractical, so fix the maximum list length in advance.",
        "Let an assistant request a label photo or decline a match. Track deferred items separately from incorrect automatic listings. If a system defers its hardest cases, report both the fraction it acts on and the error rate among those actions. A high score on a small accepted subset gives you little information about the review queue."
      ]
    },
    {
      "id": "method",
      "title": "Scope, sources and reuse",
      "paragraphs": [
        "The desk selected this question from the November 30 research brief, cutoff 12:21 UTC, and reopened the authors’ paper. The fixture has one known answer and a forced selection per item. It excludes ambiguous ground truth, multi-item lots and abstentions. The counts test the scoring method. They provide no estimate of a model’s accuracy, listing speed or sales.",
        "Reuse the SQL and table with attribution to MarketplaceBeta Research, the article URL and November 30, 2026. Keep the synthetic label when sharing the example. For the next stage of a pilot, use the [agent evaluation guide](/intelligence/analysis/ecommerce-ai-agent-evaluation-final-state-cost) to measure completion and cost after corrections."
      ]
    }
  ],
  "sources": [
    {
      "label": "LightDecision-1 preprint",
      "href": "https://arxiv.org/abs/2611.37375",
      "context": "Submitted November 27, 2026. Read November 30 for the supplied-option interface."
    },
    {
      "label": "Catalog shortlist worksheet",
      "href": "/research/catalog-shortlist-2026-11-30.sql",
      "context": "Original SQLite exercise with eight fictional cases. No external catalog data."
    }
  ]
} satisfies AnalysisArticle
