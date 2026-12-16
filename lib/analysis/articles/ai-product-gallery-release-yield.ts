import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "ai-product-gallery-release-yield",
  "seoTitle": "How many product galleries are ready after an AI edit?",
  "metaDescription": "An 80% image pass rate can leave zero or three of four product galleries ready. Use a SQLite worksheet to count complete sets and prioritize repairs.",
  "headline": "Sixteen approved photos. How many product galleries can ship?",
  "dek": "Four rejected photos can block one listing or four. A worksheet for catalog teams shows how to find the missing view that holds up a launch.",
  "publishedOn": "2026-12-15",
  "updatedOn": "2026-12-15",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Ecommerce AI",
    "Product photography",
    "Catalog operations"
  ],
  "takeaway": "Before the edit, list the required views for each child SKU. After review, count complete galleries as well as approved photos. Use the unresolved slots to plan the next edit.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "batch",
      "title": "A batch can finish before a listing is ready",
      "paragraphs": [
        "[Google’s December 8 Flow announcement](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/) describes a web editor that can batch-edit up to five images. That limit tells a creative lead what fits in one editing operation. It gives the catalog lead no way to tell whether a finished set accurately shows the product being sold.",
        "Consider a hypothetical launch of four variants of a desktop hub. The retailer wants a front view, back view, port detail, label and box-contents photo for each variant. The contents photo must show exactly which cable ships with that child SKU. Five views is the retailer’s rule in this exercise. Each image gets one review decision against the original item record."
      ]
    },
    {
      "id": "cases",
      "title": "Keep the pass rate fixed and move the four failures",
      "paragraphs": [
        "In the first run, four rejected images all belong to variant A. Its front view passes, and the other three variants have complete galleries. In the second run, the editor has added the wrong cable to the contents shot for every variant. The same number of images pass review. This time every listing is waiting for something."
      ],
      "table": {
        "caption": "Synthetic review results for the same four child SKUs and twenty required image slots.",
        "headings": [
          "Location of rejected views",
          "Approved images",
          "Rejected images",
          "Complete galleries"
        ],
        "rows": [
          [
            "Four views of variant A",
            "16 of 20",
            "4",
            "3 of 4"
          ],
          [
            "Contents shot of every variant",
            "16 of 20",
            "4",
            "0 of 4"
          ]
        ]
      }
    },
    {
      "id": "repair",
      "title": "Pick the repair that unlocks a gallery",
      "paragraphs": [
        "If the launch can go out by variant, the first run leaves three galleries available for the rest of the release checks. Photograph variant A again with its exact item and accessory set. In the second run, revisiting the sixteen approved views would do nothing for completeness. Fix and review one contents shot against its own packing list and one gallery becomes ready. If the entire family must launch together, both runs leave the family pending.",
        "This distinction also changes what to quote. If a studio reports cost per ready gallery, keep all editing and review costs in the numerator. A run with no ready galleries has no defined unit cost yet. Report the spend, pending galleries and repair work separately. The worksheet supplies counts only."
      ]
    },
    {
      "id": "ledger",
      "title": "Start the worksheet with the shot list",
      "paragraphs": [
        "Open the [SQLite gallery worksheet](/research/product-gallery-release-2026-12-15.sql). Its first rows define the expected slots before review. Results join to that list so an absent review leaves a required slot unresolved. To test this, omit the passing front-view review for variant B in the concentrated case. The planned image count stays at twenty, and ready galleries fall from three to two.",
        "For an actual pilot, key each required slot by child SKU, view and asset revision. Keep one current verdict per slot. Archive earlier attempts and record why a replacement was requested. Optional lifestyle shots belong on a separate list so an extra approved angle cannot substitute for the missing box-contents photo.",
        "Use the [hidden-detail photo test](/intelligence/analysis/ai-product-photo-hidden-detail-test) to decide what an image must establish. Then apply the gallery check to those verdicts. Keep any separate listing, rights and marketplace checks in the release process."
      ]
    },
    {
      "id": "method",
      "title": "Evidence, limits and reuse",
      "paragraphs": [
        "MarketplaceBeta’s December 15 research brief, cutoff 12:19 UTC, raised the question of how to measure accepted creative output. We read Google’s December 8 release and ran two synthetic arrangements in SQLite. All twenty slots in each arrangement have a known verdict, the same four variants and the same five required views.",
        "The two arrangements establish the endpoints for this fixture: four failures can touch as few as one gallery or as many as four. Their frequency in a live studio is unknown. We did not run Flow, inspect seller photos, test accuracy or measure throughput. When reusing the worksheet, cite MarketplaceBeta Research, December 15, 2026 and this article’s canonical URL. Keep the synthetic label and replace the shot list with your own release requirements."
      ]
    }
  ],
  "sources": [
    {
      "label": "Google Labs introduces batch editing in Flow",
      "href": "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/",
      "context": "December 8, 2026 announcement, read December 15. Describes the editor surface and batch capacity."
    },
    {
      "label": "Download the gallery release worksheet",
      "href": "/research/product-gallery-release-2026-12-15.sql",
      "context": "MarketplaceBeta Research, December 15, 2026. Original synthetic SQLite fixture."
    }
  ]
} satisfies AnalysisArticle
