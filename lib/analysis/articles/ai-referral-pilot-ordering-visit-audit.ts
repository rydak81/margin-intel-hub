import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "ai-referral-pilot-ordering-visit-audit",
  "seoTitle": "Can Your Store Measure an AI Referral Pilot?",
  "metaDescription": "Audit ordering visits before testing AI shopping referrals. A SQLite worksheet shows how uneven traffic and missing attribution limit a small pilot.",
  "headline": "Before testing AI referrals, count what each group can actually observe",
  "dek": "A catalog pilot can split products evenly and still put nearly all the identifiable AI orders on one side. A historical dry run tells you when the comparison needs more work.",
  "publishedOn": "2026-12-10",
  "updatedOn": "2026-12-10",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "AI discovery",
    "Retail analytics",
    "Experiment design"
  ],
  "takeaway": "Apply the proposed group assignments to a past period. Count distinct ordering visits and unresolved referral sources on each side before choosing a sales outcome for the pilot.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "scale",
      "title": "A growing channel can still produce a short list of visits",
      "paragraphs": [
        "BigCommerce’s [December 2 Cyber Week release](https://investors.bigcommerce.com/news-releases/news-release-details/brands-and-retailers-bigcommerce-achieve-8-growth-cyber-week) reports that AI-referred visits containing an order grew 196% year over year. They accounted for about 0.55% of ordering visits during the five days from November 26 through 30. One figure compares the channel with its own earlier volume. The other tells you how often it appeared among visits that included an order.",
        "Suppose a merchant wants to improve product specifications on half a catalog and track AI-referred purchases. An even split of product pages says little about how many ordering visits either group usually gets. Before assigning the copywriting work, replay the proposed split on a comparable historical week. The first decision is whether the outcome can be observed at all."
      ]
    },
    {
      "id": "replay",
      "title": "Replay the assignment before editing a page",
      "paragraphs": [
        "Freeze the eligible pages and specify how a visit enters a group. For example, assign it to the first eligible landing page and count it once if an order occurs during that visit. Keep visits with no eligible landing page outside both groups and log their count. If a visit later touches both groups, retain its initial assignment and flag the crossover. This measures a visit exposed through a landing page. It does not assign the whole basket to the product that was edited.",
        "Within each group, count ordering visits with a verified AI referral, a verified other source, or unresolved origin. Write down how direct traffic, stripped referrers and conflicting tags are handled. A missing referrer alone cannot establish where a shopper came from. Reconcile the three counts to the group's ordering-visit total. Use aggregate counts in the worksheet."
      ]
    },
    {
      "id": "bounds",
      "title": "A recorded zero can hide a larger range than a recorded lead",
      "paragraphs": [
        "In this hypothetical dry run, group A has three identifiable AI-referred ordering visits and group B has none. Assign every unresolved visit to other sources to get the lower bound. Assign every unresolved visit to AI to get the upper bound. Both bounds use all ordering visits in that group as the denominator.",
        "If every unresolved visit in B came from AI and none in A did, B would have the higher share. Reverse those assumptions and A would lead. The recorded lead is real as a count of identified referrals. The ranking of the underlying shares is unresolved. That is a reason to inspect tracking before launching the experiment."
      ],
      "table": {
        "caption": "Hypothetical historical dry run. Bounds assume known source labels are correct.",
        "headings": [
          "Planned group",
          "Ordering visits",
          "Known AI",
          "Known other",
          "Unresolved",
          "Possible AI share"
        ],
        "rows": [
          [
            "A",
            "400",
            "3",
            "388",
            "9",
            "0.75% to 3.00%"
          ],
          [
            "B",
            "160",
            "0",
            "152",
            "8",
            "0.00% to 5.00%"
          ]
        ]
      }
    },
    {
      "id": "decision",
      "title": "Decide what this pilot can answer",
      "paragraphs": [
        "If one group has very little historical volume, balance the proposed groups on pretest traffic and comparable products before random assignment within those blocks. If unresolved origins dominate the range, check referral capture on the landing-to-order path. A longer run can accumulate observations while leaving systematic gaps in tracking intact.",
        "If reliable attribution remains sparse, a first pilot can test whether catalog changes reach the storefront correctly. Reserve a contribution or sales-lift decision for a separately sized test with a prespecified outcome and comparison group. The [visit economics worksheet](/intelligence/analysis/cyber-monday-ai-referral-revenue-per-purchasing-visit) covers costs once the traffic can be reconciled."
      ]
    },
    {
      "id": "method",
      "title": "Method and reuse",
      "paragraphs": [
        "MarketplaceBeta’s December 10 research brief surfaced the BigCommerce report. Its global comparison covers November 26–30, 2026 and November 27–December 1, 2025. Its AI figures come from tracked visits. The release gives no raw visit counts for reproducing the reported share. We used it to select the question and supplied our own synthetic cohort for the [downloadable SQLite worksheet](/research/ordering-visit-audit-2026-12-10.sql).",
        "The worksheet gives arithmetic bounds on missing attribution in a fixed cohort. It assumes complete ordering-visit totals and accurately classified known origins. It neither models sampling uncertainty nor estimates a treatment effect. Empty groups yield undefined shares. Cite MarketplaceBeta Research, this article and December 10, 2026 when adapting the worksheet. Keep the hypothetical label with the example."
      ]
    }
  ],
  "sources": [
    {
      "label": "BigCommerce Cyber Week report",
      "href": "https://investors.bigcommerce.com/news-releases/news-release-details/brands-and-retailers-bigcommerce-achieve-8-growth-cyber-week",
      "context": "December 2, 2026. See the event-tracking methodology and the dates of the two Cyber Week periods."
    },
    {
      "label": "Ordering-visit preflight worksheet",
      "href": "/research/ordering-visit-audit-2026-12-10.sql",
      "context": "Original synthetic data and reproducible SQLite arithmetic, December 10, 2026."
    }
  ]
} satisfies AnalysisArticle
