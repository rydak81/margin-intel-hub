import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "product-photo-crop-paired-errors",
  "seoTitle": "How to Test AI Cropping on Product Photos",
  "metaDescription": "Reproduce a 191-image benchmark result, then use a paired worksheet to track which listing details a crop recovers and which it loses.",
  "headline": "What a better crop score can hide in a product listing",
  "dek": "A crop helped an image model answer 52 more questions overall. Before making a close-up the default for seller photos, count the answers that changed in each direction.",
  "publishedOn": "2026-12-01",
  "updatedOn": "2026-12-01",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Product photography",
    "Catalog operations",
    "Model evaluation"
  ],
  "takeaway": "Keep the original photo and score both views on the same question. A gain in total correct answers can coexist with errors on details the original already got right.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "bench",
      "title": "A close-up answers a different question from a wide shot",
      "paragraphs": [
        "Imagine a seller photographing a camera and its kit lens. A close-up lets a listing assistant read the lens inscription. If the assistant also uses that close-up to describe everything in the box, it has lost the part of the frame showing the charger. An operator deciding which photo to send needs to know which details each view preserves.",
        "A November 30 [Clipstral preprint](https://arxiv.org/html/2611.40240v1) gives us a way to quantify the problem. The researchers asked an image model to choose the correct caption for each of 191 images. They repeated the test with the same candidates and a crop around the annotated target. Clipstral scored 40.3% with the whole image and 67.5% with the crop. The authors even extended 11 crops to keep a reference object in view for spatial questions. A production cropper has to find that context for itself."
      ]
    },
    {
      "id": "pairs",
      "title": "The same 52-answer gain fits two very different failure patterns",
      "paragraphs": [
        "We reconstructed the only whole-item counts that round to the Table 8 scores on 191 items. The full view got 77 right and the crop got 129 right, a gain of 27.2 percentage points. What the two totals leave open is whether the crop preserved every one of the original 77 correct answers.",
        "Our [SQLite worksheet](/research/product-photo-crop-audit-2026-12-01.sql) enumerates every overlap consistent with those totals. The two rows below are the endpoints of that range. Neither row claims to describe the model’s actual item-by-item predictions."
      ],
      "table": {
        "caption": "Possible paired results for the same 191 benchmark items, derived from Table 8",
        "headings": [
          "Possible overlap",
          "Right in both",
          "Right only with crop",
          "Right only with full view",
          "Wrong in both"
        ],
        "rows": [
          [
            "Most shared correct answers",
            "77",
            "52",
            "0",
            "62"
          ],
          [
            "Fewest shared correct answers",
            "15",
            "114",
            "62",
            "0"
          ]
        ]
      }
    },
    {
      "id": "ledger",
      "title": "Test the listing decision you plan to automate",
      "paragraphs": [
        "Make each row one item and one claim a buyer would rely on, such as the exact lens model or whether a charger is included. Have someone establish the answer from the physical item or other independent evidence. Freeze the intake batch, model version, prompt and scoring rule. Run the original photo and the crop your app actually generates against the same claim. A hand-marked reference crop can be a third diagnostic view when you need to see whether the cropper found the right region.",
        "Record correct, wrong or deferred for each view. Keep a missing crop as its own outcome and retain claims with unresolved reference answers in the intake count. The worksheet includes a small fictional ledger that groups these transitions. Replace it with private pilot data to see how often the crop repairs an error, introduces one, or sends a claim back to the seller.",
        "Read the rows where the full photo was right and the crop was wrong before choosing a default. If accessory claims fail when packaging leaves the frame, keep the full view for those claims. If the close-up resolves model markings, use it for that field. When the views conflict on a detail that changes what the buyer receives, show both to the seller and ask for confirmation before listing."
      ]
    },
    {
      "id": "methods",
      "title": "Scope, sources and reuse",
      "paragraphs": [
        "The December 1 MarketplaceBeta research brief, cutoff 12:22:59 UTC, led us to the authors’ preprint and model card. Our calculation uses all 191 items in the Clipstral row of Table 8 and assumes one top-choice outcome per item, as described in Appendix A.6. Each question offered two or four captions. The calculation uses the published rounded percentages and no individual predictions. The feasible range describes missing pairing information. Only paired predictions could locate the observed result within that range.",
        "The reference crops use the benchmark annotations. The test supplies no estimate of accuracy on seller photos, automatic crop quality or listing outcomes. For a separate failure that can happen after image intake, use our [catalog shortlist worksheet](/intelligence/analysis/catalog-ai-shortlist-coverage) to check whether search offered the right variant.",
        "Reuse the derived table and original worksheet with attribution to MarketplaceBeta Research, this article URL and December 1, 2026. Cite the Clipstral authors for the underlying benchmark. The worksheet contains aggregate figures and fictional examples only."
      ]
    }
  ],
  "sources": [
    {
      "label": "Clipstral preprint, Table 8 and Appendix A.6",
      "href": "https://arxiv.org/html/2611.40240v1",
      "context": "Submitted November 30, 2026. Benchmark setup, reported accuracies and annotated crop protocol."
    },
    {
      "label": "Mistral Multimodal Embed model card",
      "href": "https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B",
      "context": "Accessed December 1, 2026. Model identity and link to the authors’ paper."
    },
    {
      "label": "Paired crop audit worksheet",
      "href": "/research/product-photo-crop-audit-2026-12-01.sql",
      "context": "December 1, 2026. Reconstructs the bounds and includes a fictional intake ledger."
    }
  ]
} satisfies AnalysisArticle
