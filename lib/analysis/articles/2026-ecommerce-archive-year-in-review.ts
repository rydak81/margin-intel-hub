import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "2026-ecommerce-archive-year-in-review",
  "headline": "2026 in review: what 7,029 ecommerce headlines can tell an operator",
  "seoTitle": "2026 ecommerce year in review through December 15",
  "metaDescription": "A matched-source audit of ecommerce headlines, three changes to agentic checkout, and a reproducible way to turn coverage into merchant tests.",
  "dek": "Advertising gained headline share until we gave each source an equal vote. Shopping agents drew exactly 52 mentions in each comparison window, even as the work of managing an agent order changed.",
  "publishedOn": "2026-12-16",
  "updatedOn": "2026-12-16",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "7 min",
  "tags": [
    "Original research",
    "Ecommerce AI",
    "2026 in review"
  ],
  "takeaway": "Use archive signals to choose a question. Before changing spend or catalog rules, find the underlying product change and test what it does to one merchant workflow.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "archive",
      "title": "How much of the year did we capture?",
      "paragraphs": [
        "MarketplaceBeta held 11,126 article records at the time of this read. We screened every one of the 8,297 records dated January 1 through December 15, 2026. After removing 1,055 ineligible records and 213 duplicates, 7,029 unique headlines remained. January and February contributed only 172 eligible headlines combined. March contributed 476 and April 838. Publication dates can precede the date a story entered the archive.",
        "For a comparable spring and fall reading, we took two complete 90-day windows, March 1–May 29 and September 1–November 29. Eleven domains supplied at least five eligible headlines in each window. They accounted for 1,678 of 2,122 eligible spring headlines and 1,616 of 1,710 in fall. The monthly download includes the rest of the year through December 15."
      ]
    },
    {
      "id": "mix",
      "title": "The advertising story depends on who gets a vote",
      "paragraphs": [
        "Advertising terms appeared in 76 of 1,678 matched headlines in spring (4.53%) and 89 of 1,616 in fall (5.51%). A dashboard built on those two percentages would show an increase. Averaging the eleven domain percentages instead moved the share from 8.62% to 7.50%. Only two domains increased, five decreased and four were flat.",
        "One detail explains why the totals deserve a second look. URLs hosted on Google News supplied 39 advertising matches in spring and 65 in fall. Removing that host leaves 37 of 1,371 spring headlines and 24 of 1,374 fall headlines. A Google News URL identifies a distribution channel and can represent multiple original publishers. Use the hosted-domain result to decide which primary sources to inspect before treating coverage as a budget signal."
      ],
      "figure": {
        "src": "/research/archive-2026-coverage.svg",
        "alt": "Spring-to-fall advertising change was plus 0.98 percentage points pooled and minus 1.12 points equally weighted. The other three topics kept the same direction under both weightings.",
        "caption": "Percentage-point change between the two 90-day windows. Equal domain weighting gives a small publisher and a high-volume outlet the same influence."
      },
      "table": {
        "caption": "Four pre-existing headline dictionaries. A headline can match multiple topics. Last two columns show percentage-point changes.",
        "headings": [
          "Topic",
          "Spring matches / total",
          "Fall matches / total",
          "Pooled Δ",
          "Equal-domain Δ"
        ],
        "rows": [
          [
            "AI agents",
            "52 / 1,678",
            "52 / 1,616",
            "+0.12",
            "+0.32"
          ],
          [
            "Fees and margins",
            "50 / 1,678",
            "32 / 1,616",
            "-1.00",
            "-0.44"
          ],
          [
            "Fulfillment and returns",
            "163 / 1,678",
            "169 / 1,616",
            "+0.74",
            "+0.62"
          ],
          [
            "Advertising",
            "76 / 1,678",
            "89 / 1,616",
            "+0.98",
            "-1.12"
          ]
        ]
      }
    },
    {
      "id": "agents",
      "title": "An unchanged count can hide a new operating job",
      "paragraphs": [
        "The shopping-agent dictionary returned 52 matched headlines in each window. Some uses of “AI agent” describe infrastructure. A merchant needs to know whether a change reaches a product field, a checkout setting or an order record. Three releases from Shopify illustrate the difference. They are dated examples from the wider archive, separate from the eleven-domain comparison.",
        "October 9: Shopify began sharing compare-at prices through Catalog and documented the merchant control. Pick a discounted variant, record its current and compare-at prices, then check whether the agent-facing representation agrees with your intended markdown. [Release note](https://changelog.shopify.com/posts/compare-at-prices-now-displayed-to-agentic-channels)",
        "November 23: Shopify described agentic checkout for ChatGPT and the settings that govern eligible stores. Have the channel owner record the actual store setting and the intended policy. An assistant can flag a discrepancy for review. [Release note](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt)",
        "November 25: Shopify documented additional payment authorization evidence in chargeback responses for agent orders. Ask the operations owner to check a redacted eligible case for the spending limit and recorded approval, and for the assistant name when available. Keep an absent optional name distinct from a missing approval. [Release note](https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders)"
      ]
    },
    {
      "id": "use",
      "title": "Give your agent a decision it can validate",
      "paragraphs": [
        "Start with a narrow brief: “Use the [archive JSON](/research/archive-2026-to-dec15.json). Recompute the advertising result with every headline weighted equally, with each domain weighted equally, and without the Google News host. Return counts, denominators and the sign under each rule. Explain which result would change my decision.” The three directions should be up, down and down.",
        "Next ask for one read-only pilot. For a pricing team, supply a redacted export with SKU, current price, compare-at price and observation timestamp from both surfaces. Join on SKU and comparable timestamps. Return matched, mismatched and unobserved counts plus a review queue. In a hypothetical test with one correct match, one conflicting price and one missing channel record, expect one case in each bucket. A missing record cannot establish a wrong price.",
        "Review one mismatch against the dated source before changing a setting. Track correction time and the number of verified mismatches resolved. If the queue grows around upload cutoff, run the [catalog queue experiment](/intelligence/analysis/catalog-ai-review-queue-cutoff) on your own arrival times."
      ]
    },
    {
      "id": "method",
      "title": "Methods and reuse",
      "paragraphs": [
        "The unit is a headline in the stored archive. We used UTC publication dates, the existing relevance flag, score threshold of 40, operator editorial filter and headline dictionaries. Connected duplicate IDs, normalized titles and canonical URLs collapse to the earliest eligible occurrence across the year. The aggregate file includes monthly counts, the two window boundaries and both numerators and denominators by domain. No dated rows were invalid after screening. A December record belongs to a partial month.",
        "Source selection, changing editorial output, incomplete synonyms and syndicated paraphrases limit interpretation. These counts measure coverage. Merchant adoption, ad spend and sales require merchant records. Cite MarketplaceBeta Research, December 16, 2026, the canonical URL and the cutoff when reusing the aggregate figures."
      ]
    }
  ],
  "sources": [
    {
      "label": "Shopify shares compare-at prices",
      "href": "https://changelog.shopify.com/posts/compare-at-prices-now-displayed-to-agentic-channels",
      "context": "October 9, 2026."
    },
    {
      "label": "Shopify adds ChatGPT checkout controls",
      "href": "https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt",
      "context": "November 23, 2026."
    },
    {
      "label": "Shopify adds payment authorization evidence",
      "href": "https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders",
      "context": "November 25, 2026."
    },
    {
      "label": "Machine-readable archive results",
      "href": "/research/archive-2026-to-dec15.json",
      "context": "Publication dates through December 15, 2026. Public aggregate counts only."
    }
  ]
} satisfies AnalysisArticle
