import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "cyber-monday-ai-referral-revenue-per-purchasing-visit",
  "seoTitle": "Cyber Monday AI Referrals: Revenue per Purchasing Visit",
  "metaDescription": "Use Adobe’s Cyber Monday figures and a SQLite worksheet to separate conversion, spend per purchasing visit and contribution after costs.",
  "headline": "AI referrals earned twice as much per visit. What happened after shoppers decided to buy?",
  "dek": "Adobe’s Cyber Monday figures let us separate two effects retailers often budget as one. Most of the change in the relative advantage came from how often visits turned into purchases.",
  "publishedOn": "2026-12-02",
  "updatedOn": "2026-12-02",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "AI discovery",
    "Retail analytics",
    "Channel economics"
  ],
  "takeaway": "Measure purchase conversion and revenue per purchasing visit separately. Before increasing a channel budget, repeat the comparison with contribution per visit after returns and variable costs.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "decision",
      "title": "Which advantage would your store have to reproduce?",
      "paragraphs": [
        "An AI-referred shopper might arrive ready to buy, choose more expensive goods, or do both. Those possibilities call for different investments. Improving the landing page for someone who already picked a product is a different job from recommending a larger basket. Revenue per visit alone cannot tell a retailer which bet to test.",
        "Our December 2 research brief flagged [Adobe’s December 1 Cyber Monday release](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record). For November 30, Adobe reported 72% higher purchase conversion and 103% higher revenue per visit for AI referrals versus other traffic to U.S. retail sites. Both are same-day channel comparisons. Its separately reported 91% growth in AI referral traffic compares clicks with a year earlier. Mixing those comparisons would give a misleading estimate of the value of a new visitor."
      ]
    },
    {
      "id": "bridge",
      "title": "Take the conversion difference out of the revenue difference",
      "paragraphs": [
        "Divide revenue per visit by the fraction of visits that resulted in a purchase. Visits cancel, leaving revenue per purchasing visit. Apply the same identity to the ratios between channels. For 2026, 2.03 divided by 1.72 gives 1.180. That is roughly 18% more revenue per purchasing visit. Calling it average order value would require knowing how many orders each purchasing visit generated."
      ],
      "table": {
        "caption": "AI-referred traffic relative to other traffic on each Cyber Monday. A ratio of 1.00 means parity.",
        "headings": [
          "Cyber Monday",
          "Revenue per visit",
          "Purchasing visits / all visits",
          "Implied revenue per purchasing visit"
        ],
        "rows": [
          [
            "2025",
            "1.35×",
            "1.17×",
            "1.154×"
          ],
          [
            "2026",
            "2.03×",
            "1.72×",
            "1.180×"
          ]
        ]
      },
      "bullets": [
        "Across the two days the relative conversion ratio grew by about 47% (1.72 / 1.17). The relative spend per purchasing visit grew by about 2% (1.180 / 1.154). These are changes in ratios. The published figures cannot tell us whether either channel’s absolute conversion rate rose.",
        "The calculation assumes Adobe’s two comparisons use the same visits and compatible revenue totals. The source rounds the reported differences and omits channel-level visit counts, purchase counts and revenue totals. Those gaps prevent reconstructing dollar values, uncertainty intervals or the effect of moving a particular shopper between channels."
      ]
    },
    {
      "id": "worksheet",
      "title": "Use the same denominator when you take costs out",
      "paragraphs": [
        "The [runnable SQLite worksheet](/research/ai-referral-visit-bridge-2026-12-02.sql) first reproduces the published comparison. Its second query uses fictional retail data to show why a budget decision can differ from a revenue ranking. Both channels supply 1,000 visits. One yields $8 in sales per visit against $6 for the other, yet keeps only $1 per visit after the specified costs and refunds, against $1.50. The reversal comes from the example inputs. Adobe did not report channel profitability.",
        "For your store, freeze a date range and a return cutoff, define one channel assignment per visit, and keep every eligible visit, including those with no order. Join orders, discounts, refunds and variable costs only after deduplicating orders. Count distinct purchasing visits even when one visit produces multiple orders. Preserve unattributed visits in a separate group and report any missing cost coverage before comparing contribution.",
        "Split the result by landing product and new versus returning shopper where the sample supports it. If the advantage disappears within comparable groups, look at the traffic mix before redesigning checkout. If conversion holds but contribution falls, inspect discounts, fulfillment and returns before increasing acquisition spend. A channel budget test still needs a comparison group that can tell you what would have happened without the extra spend."
      ]
    },
    {
      "id": "method",
      "title": "Methods and reuse",
      "paragraphs": [
        "MarketplaceBeta selected the question from its December 2 research brief, cutoff 12:35 UTC. We used Adobe’s December 1 release for both Cyber Mondays. The observed population is traffic to the U.S. retail sites Adobe measured. AI traffic requires a click from an AI source. Unclicked recommendations, marketplace-wide adoption, and orders independently placed by an agent fall outside this comparison. No merchant records or raw Adobe data enter the worksheet.",
        "Cite MarketplaceBeta Research, December 2, 2026, and this article URL when reusing the calculation. Credit Adobe for the four reported comparisons and retain the fictional label on the cost example. Use our [order-ledger guide](/intelligence/analysis/chatgpt-discovery-metrics-order-ledger) to reconcile referral attribution with completed orders."
      ]
    }
  ],
  "sources": [
    {
      "label": "Adobe U.S. Cyber Monday report",
      "href": "https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record",
      "context": "Published December 1, 2026. Reports November 30 outcomes and prior Cyber Monday comparators."
    },
    {
      "label": "Visit economics worksheet",
      "href": "/research/ai-referral-visit-bridge-2026-12-02.sql",
      "context": "Original SQLite calculations, December 2, 2026. Includes a fictional contribution example."
    }
  ]
} satisfies AnalysisArticle
