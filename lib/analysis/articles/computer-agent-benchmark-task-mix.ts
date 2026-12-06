import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "computer-agent-benchmark-task-mix",
  "seoTitle": "When Task Weights Reverse an AI Agent Ranking",
  "metaDescription": "Reproduce a ranking reversal in OS-Omni. Use a downloadable SQL worksheet to see how a small change in task mix changes which agent leads.",
  "headline": "How much does task mix have to change before an AI agent ranking flips?",
  "dek": "In one computer-use benchmark, moving a small share of the score to cross-platform work reverses the order of two agents. The underlying task results stay fixed.",
  "publishedOn": "2026-11-28",
  "updatedOn": "2026-11-28",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "AI agents",
    "model evaluation",
    "ecommerce operations"
  ],
  "takeaway": "Record how often your team performs each kind of task before choosing the weights for an agent pilot. A close benchmark ranking can change under a modest shift in that mix.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "ranking",
      "title": "One benchmark, two defensible answers",
      "paragraphs": [
        "The November 25 [OS-Omni v1 preprint](https://arxiv.org/html/2611.34232v1) reports that GPT-6 Astra completed 201 of 300 computer-use tasks and Claude Opus 5.5 completed 200. Yet Claude leads in the paper’s equal-group average. The authors explain why: the test includes six single-platform groups of 48 tasks each, plus a smaller group of 12 cross-platform workflows. Giving every group an equal vote gives each cross-platform task four times the weight of a single-platform task.",
        "We asked a narrower question. If the six single-platform groups retain equal weight within their pool, how much of the overall score must go to cross-platform work to erase GPT’s one-task lead? Our [recalculation from Table 1](/research/agent-task-mix-2026-11-28.sql) puts the tie at one nineteenth of total weight, about 5.26%. The benchmark’s equal-task mix assigns that group 4%."
      ],
      "table": {
        "caption": "Recalculated from OS-Omni v1. Entries are passed tasks divided by attempted tasks; percentages below are weighted scores.",
        "headings": [
          "Agent",
          "Single-platform pool",
          "Cross-platform pool",
          "Equal task",
          "Equal group"
        ],
        "rows": [
          [
            "GPT-6 Astra",
            "194 / 288",
            "7 / 12",
            "67.0%",
            "66.1%"
          ],
          [
            "Claude Opus 5.5",
            "190 / 288",
            "10 / 12",
            "66.7%",
            "68.5%"
          ]
        ]
      }
    },
    {
      "id": "calculation",
      "title": "Where the ranking turns",
      "paragraphs": [
        "On single-platform work GPT has a four-pass advantage across 288 tasks. On cross-platform work Claude has a three-pass advantage across 12 tasks. Let w be the share of the score reserved for cross-platform work. Using the counts in the table, Claude’s advantage is w × (3/12) − (1 − w) × (4/288). Setting that difference to zero gives w = 1/19.",
        "Below that weight GPT leads on these fixed observations. Above it Claude leads. The [standalone SQLite worksheet](/research/agent-task-mix-2026-11-28.sql) reproduces the authors’ two averages, the exact tie, and an illustrative workload where one task in ten crosses platforms. The crossover describes this sample and this weighting rule. It supplies no estimate of how either model will perform in a seller account."
      ]
    },
    {
      "id": "operator",
      "title": "Build a scorecard from the work in your queue",
      "paragraphs": [
        "For an ecommerce pilot, start with a fixed period of completed work and define the unit before counting. A catalog correction that needs several clicks can still be one job. A stock discrepancy that starts in a warehouse app and ends in a seller portal can also be one job. Count a handoff consistently so the same work cannot inflate a category simply because it has more steps. These are hypothetical examples; neither workflow was tested here.",
        "Classify the jobs before seeing model results. Preserve unclassified cases and report their share. Choose the weights that answer the purchasing question: observed job frequency for throughput, or a separately documented business priority if some errors cost more. Run both agents on the same representative tasks, check the saved final state, and record retries, reviewer time and cost per accepted result. Use the [ecommerce agent evaluation worksheet](/intelligence/analysis/ecommerce-ai-agent-evaluation-final-state-cost) to define acceptance.",
        "If plausible workload mixes select different agents, test the tasks that drive the difference before switching providers. If an error is unacceptable at any frequency, make it a separate pass condition. A weighted average can otherwise hide that failure."
      ]
    },
    {
      "id": "method",
      "title": "Method, scope and reuse",
      "paragraphs": [
        "MarketplaceBeta selected this question from its November 28 research brief, cutoff 12:54:46 UTC. We used the two model rows in Table 1 of the authors’ v1 preprint, the published group sizes and their stated total passes. The displayed cross-platform percentages uniquely identify integer counts of seven and ten out of twelve. Subtracting those counts from total passes gives the single-platform numerators in our table. All 300 tasks remain in both calculations.",
        "We reweighted published results without running the agents. Aggregate counts cannot establish which individual tasks both agents passed, statistical superiority, production reliability or merchant outcomes. The exercise holds the balance within the single-platform pool fixed; a different mix inside that pool changes the crossover.",
        "To reuse this calculation, cite OS-Omni v1 Table 1 for the source results and MarketplaceBeta Research, November 28, 2026, for the sensitivity worksheet. Preserve the denominators and the within-pool weighting assumption."
      ]
    }
  ],
  "sources": [
    {
      "label": "OS-Omni v1, Table 1 and section 4.2",
      "href": "https://arxiv.org/html/2611.34232v1",
      "context": "Preprint dated November 25, 2026. Consulted November 28 for task counts, group definitions and reported results."
    },
    {
      "label": "MarketplaceBeta task-mix worksheet",
      "href": "/research/agent-task-mix-2026-11-28.sql",
      "context": "Original SQLite recalculation. No model calls or merchant records."
    }
  ]
} satisfies AnalysisArticle
