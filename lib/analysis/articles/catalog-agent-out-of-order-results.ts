import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "catalog-agent-out-of-order-results",
  "seoTitle": "How to Test Late AI Catalog Checks Before Publishing",
  "metaDescription": "Replay six possible arrival orders for three catalog checks. See when an old pass can release the wrong variant and how to match the result to the draft.",
  "headline": "The last catalog check to finish can approve the wrong listing",
  "dek": "A slow result for yesterday’s draft can arrive after today’s correction. A small replay shows why even a check tied to the right color can release the wrong pack count.",
  "publishedOn": "2026-12-11",
  "updatedOn": "2026-12-11",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "AI agents",
    "Catalog operations",
    "Product data"
  ],
  "takeaway": "Keep the check tied to the exact child SKU, saved revision and validation job. A missing result for that combination leaves the draft pending, even when another check has passed.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "late-pass",
      "title": "Which blue listing passed?",
      "paragraphs": [
        "Imagine a seller offering blue and green storage bins under one parent listing. The original blue draft correctly describes a single bin. While its check runs, an editor imports a new title that promises a pair. The new check catches the mistake. Then the older check comes back clean. A dashboard showing the latest result for blue now says “pass.” Both checks did their jobs. The dashboard answered the wrong question.",
        "Anthropic’s [December 9 release notes](https://platform.claude.com/docs/en/release-notes/overview) describe a Messages API feature that lets Claude keep working while an application runs a tool. The [implementation guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools) explains that Claude can finish a turn while the call remains open. The application tracks outstanding work and supplies the result later. That leaves a catalog team with a design choice about which draft a returned result can clear."
      ]
    },
    {
      "id": "replay",
      "title": "Run the same checks in every possible order",
      "paragraphs": [
        "We built a synthetic replay with three jobs already in flight. A checks the old blue draft, B checks the current blue draft and C checks green. The first case gives A and C a pass and B a failure. The second reverses every verdict, so a correct new blue draft can be held up by an old failure.",
        "For each case we enumerated all six arrival orders and read the dashboard after all three results arrived. A family-wide display is right only when B finishes last. A display filtered to blue ignores C, but still goes wrong whenever A finishes after B. Looking up B directly always returns the intended verdict by construction."
      ],
      "table": {
        "caption": "Synthetic replay. Each row applies a different lookup rule to the same six sequences per case.",
        "headings": [
          "Result used for blue",
          "Incorrect releases when B fails",
          "Incorrect holds when B passes"
        ],
        "rows": [
          [
            "Last to finish in the family",
            "4 of 6",
            "4 of 6"
          ],
          [
            "Last to finish for blue",
            "3 of 6",
            "3 of 6"
          ],
          [
            "Exact job for this revision",
            "0 of 6",
            "0 of 6"
          ]
        ]
      }
    },
    {
      "id": "walkthrough",
      "title": "Read one failure from left to right",
      "paragraphs": [
        "Open the [SQLite replay](/research/catalog-result-order-2026-12-11.sql) and find BCA under “current fails.” B catches the incorrect pack count. Green passes next. Finally the old blue listing passes. Even if the team hides green from the blue dashboard, A still replaces B. A seller investigating the incident needs the draft attached to each check to see why two accurate results disagree.",
        "Try CBA and CAB side by side. The same results arrive for the same products. Swapping the final two arrivals changes what the blue-only display recommends. If your staging workflow also changes its release decision, capture the two records it used before changing the model or prompt."
      ]
    },
    {
      "id": "handoff",
      "title": "What to put on the review screen",
      "paragraphs": [
        "Use the parent to group related work. On each child row show the exact revision under review, its active validation job and the verdict for that job. Keep prior results in the history. If a reviewer edits the pack count, mark the new revision pending and request a fresh check. If a retry replaces a job, record which attempt now owns the decision.",
        "At release, check that the selected draft is still current and that its own required checks have passed. Keep any separate approval requirements in place. Then reconcile what the marketplace actually displays with the approved version using the [agent evaluation worksheet](/intelligence/analysis/ecommerce-ai-agent-evaluation-final-state-cost)."
      ]
    },
    {
      "id": "methods",
      "title": "Scope and reuse",
      "paragraphs": [
        "MarketplaceBeta selected the question from its December 11 research brief, cutoff 12:17 UTC. We checked the dated announcement and read the undated Messages API guide on December 11. The listing example and lookup rules are our own. We ran the SQLite replay locally with two sets of fixed verdicts, three jobs and one final result per job.",
        "The counts describe possible sequences. Real jobs can take very different lengths of time, so these fractions cannot estimate how often a live workflow will fail. The replay excludes missing and duplicate results, retries and marketplace processing. It measures neither model accuracy nor performance in a live seller account. Cite MarketplaceBeta Research, this article and December 11, 2026 when reusing the exercise. Retain the synthetic label."
      ]
    }
  ],
  "sources": [
    {
      "label": "Claude Platform release notes",
      "href": "https://platform.claude.com/docs/en/release-notes/overview",
      "context": "December 9, 2026 entry on asynchronous tools for the Messages API."
    },
    {
      "label": "Anthropic’s async tools guide",
      "href": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools",
      "context": "Undated, read December 11, 2026. Describes running calls and final results."
    },
    {
      "label": "Download the SQLite replay",
      "href": "/research/catalog-result-order-2026-12-11.sql",
      "context": "MarketplaceBeta Research, December 11, 2026. Original synthetic data and all twelve case and sequence combinations."
    }
  ]
} satisfies AnalysisArticle
