import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "ai-product-photo-hidden-detail-test",
  "seoTitle": "How to Check Hidden Details in AI-Edited Product Photos",
  "metaDescription": "Removing a tag can reveal details the camera never saw. Run a visibility test and use a seller’s shot list to check AI-edited product photos.",
  "headline": "Remove the tag from a product photo. What should be underneath?",
  "dek": "An AI editor can fill the space behind a price tag. A seller still needs a way to tell whether the newly visible surface belongs to the item for sale.",
  "publishedOn": "2026-12-09",
  "updatedOn": "2026-12-09",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Product photography",
    "Catalog operations",
    "AI image editing"
  ],
  "takeaway": "Before removing an object, mark what it covers. If the edit would reveal a buyer-relevant detail that no original photo shows, take another shot with the obstruction moved.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "covered-surface",
      "title": "A tag across the casing",
      "paragraphs": [
        "Imagine photographing a used drill with a paper price tag folded over its side. The tag hides the spot where a model marking might be. An editor removes the tag and returns an uninterrupted strip of yellow plastic. The image looks ready. Can you now tell a buyer that the casing is unmarked?",
        "That question became more immediate on December 8. In its [Nano Banana 3 announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/), Google describes splitting an image into editable layers and filling in material previously hidden behind each piece. Moving a layer can therefore expose generated detail. The feature is useful when the newly visible area is a studio backdrop. It demands a different review when that area is the product."
      ]
    },
    {
      "id": "same-input",
      "title": "Two items can produce exactly the same photograph",
      "paragraphs": [
        "We built a small test in SQLite. Picture an eight-by-six grid representing a close-up of the casing. On item A the surface is plain. Item B has a dark marking covering four cells. An opaque tag covers the same central sixteen cells on each item, including the entire marking. The visible cells around the tag are identical.",
        "Remove the tag from the two known originals and the marking becomes visible on only one. An editor given the tagged photo alone gets precisely the same input in both cases. Filling the patch with plain casing gives the right result for A and the wrong result for B. Asking the editor for several alternatives gives the seller more possibilities to choose from, but no observation that resolves which item was photographed."
      ],
      "table": {
        "caption": "Exact results from the synthetic grid, one view of each of two possible items",
        "headings": [
          "What we compared",
          "Result"
        ],
        "rows": [
          [
            "Cells in each photograph",
            "48"
          ],
          [
            "Cells exposed by removing the tag",
            "16"
          ],
          [
            "Cells that differ between the two tagged photographs",
            "0"
          ],
          [
            "Cells that differ between the two unobstructed items",
            "4"
          ]
        ]
      }
    },
    {
      "id": "shot-list",
      "title": "Turn the proposed edit into a shot list",
      "paragraphs": [
        "Before editing, draw around the tag or prop on a copy of the original. Trace the product edge through the visible area as far as the photograph permits. Mark each region the edit will expose as backdrop, product or uncertain. If the original hides the edge itself, that region belongs in the uncertain column.",
        "For a backdrop-only patch, inspect the silhouette in the finished image. For a patch over the product, write down the buyer question the edit might answer by accident. Does the casing have a scratch? Which switch is fitted? Is the mounting hole present? Take a second photo of the same unit with the obstruction moved, keeping the original frame for orientation. A manufacturer's stock shot can help identify where to look. It cannot establish the condition of a used unit.",
        "Use the second shot directly if it shows the item clearly. If the edit stays in the listing, compare the exact exported revision with that shot and record the reference alongside it. When a new shot is unavailable, retain an honest view of the obstruction or choose a different original. The [product-image review worksheet](/intelligence/analysis/product-image-ai-commercial-use-review) covers the remaining checks, including accessories and variant identity."
      ]
    },
    {
      "id": "methods",
      "title": "Reproduce the result",
      "paragraphs": [
        "The December 9 MarketplaceBeta research brief identified Google’s December 8 announcement. We checked the publisher’s description and built an independent visibility test. Download the [SQLite example](/research/hidden-detail-test-2026-12-09.sql) and run it against an empty database. Move the dark square partly outside the tag and rerun it. The original photographs begin to differ as soon as any part of the marking is visible.",
        "The unit is a grid cell. All 48 cells are present in each synthetic photograph. The 16 covered cells are observations of paper and supply no direct view of the casing beneath it. The example assumes an opaque tag and a single camera angle. It establishes an ambiguity in that input. It supplies no estimate of how often a particular editor guesses correctly, how long reviews take or what happens to sales.",
        "To reuse the test or shot list, cite MarketplaceBeta Research, this article and December 9, 2026. Keep the synthetic-example label with the counts."
      ]
    }
  ],
  "sources": [
    {
      "label": "Google’s Nano Banana 3 announcement",
      "href": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
      "context": "Published December 8, 2026. The layer-splitting description explains how the model fills hidden areas. Features vary by product."
    },
    {
      "label": "Download the hidden-detail test for SQLite",
      "href": "/research/hidden-detail-test-2026-12-09.sql",
      "context": "Original reproducible example, December 9, 2026. Contains synthetic geometry only."
    },
    {
      "label": "MarketplaceBeta product-image review worksheet",
      "href": "/research/product-image-review-2026-11-27.json",
      "context": "November 27, 2026. Use the existing review fields to record a reference, an asset revision and the listing decision."
    }
  ]
} satisfies AnalysisArticle
