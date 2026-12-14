import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "computer-agent-benchmark-task-mix",
  "seoTitle": "When Task Weights Reverse an AI Agent Ranking",
  "metaDescription": "Reproduce a ranking reversal in OS-Omni. Use a downloadable SQL worksheet to see how a small change in task mix changes which agent leads.",
  "headline": "How much does task mix have to change before an AI agent ranking flips?",
  "dek": "In one computer-use benchmark, moving a small share of the score to cross-platform work reverses the order of two agents. The underlying task results stay fixed.",
  "publishedOn": "2026-11-28",
  "updatedOn": "2026-12-07",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "6 min",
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
      "id": "regrade",
      "title": "Did the agent change, or did the grader change?",
      "paragraphs": [
        "Suppose a catalog team replaces its listing assistant and tightens its release rule in the same week. The old dashboard accepted five of six listings. The new one accepts three. Rolling back the assistant looks reasonable until someone asks how many old listings would pass today’s rule.",
        "This question came from MarketplaceBeta’s December 7 research brief, cut off at 12:15 UTC. [Vals AI’s Vibe Code Bench v1.1.1](https://www.vals.ai/benchmarks/vibe-code-v1-1-1) describes a November 23 update that tested the applications its models had already built. The revised test required every substep to pass, up from 90%. Vals also changed its browser-testing agent, reviewed test steps and added a second judge for failed checks. The same applications received lower scores. The published comparison bundles several grading changes, so it cannot tell a seller how much of the drop came from the threshold alone.",
        "Our [SQLite exercise](/research/agent-rubric-crossover-2026-12-07.sql) isolates that threshold. It uses six fictional child listings with ten binary checks each. Each listing has two saved outputs, one from the original workflow and one from its revision. Every output has a complete review. The table counts accepted listings under each rule. The source paper’s applications and scores do not enter this fixture.",
        "Read down the right column to decide whether to roll back under today’s rule. The revision passes three listings against the original’s two. Read across the original row to see the effect of tightening the rule on unchanged outputs. Three formerly accepted listings now fail. Comparing five with three across the diagonal conceals both effects. In the fixture, the preferred workflow actually reverses when the team changes what counts as acceptable."
      ],
      "table": {
        "caption": "Fictional catalog review. Each cell counts accepted listings out of the same six.",
        "headings": [
          "Saved output",
          "At least 9 of 10 checks",
          "All 10 checks"
        ],
        "rows": [
          [
            "Original workflow",
            "5 / 6",
            "2 / 6"
          ],
          [
            "Revised workflow",
            "3 / 6",
            "3 / 6"
          ]
        ]
      }
    },
    {
      "id": "run-the-crossover",
      "title": "Keep enough evidence to rescore last week’s listings",
      "paragraphs": [
        "Before the next pilot, save the exact output for each child SKU along with the dated source listing, the ten check results and the grader version. Decide in advance which errors block release. An incorrect pack count can ship the wrong quantity even if nine copy checks pass. For a live pilot, make that a required check under both rules. The equal-weight thresholds in the exercise exist to make the arithmetic inspectable.",
        "Use the same SKU cases for all four cells. A missing review stays in the assigned denominator and gets a separate missing count. If the new rubric asks for evidence the old review never captured, reopen the archived output and source. Where those are unavailable, mark the comparison incomplete. Inspect the cases that switched decisions before changing the model or the release rule.",
        "These constructed scores show how to diagnose a change. They provide no estimate of merchant accuracy or profit. Cite MarketplaceBeta Research, December 7, 2026, when reusing the fixture, and keep the hypothetical label. Cite Vals AI separately for its regrading procedure."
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
      "label": "Vals AI grader release notes",
      "href": "https://www.vals.ai/benchmarks/vibe-code-v1-1-1",
      "context": "Version 1.1.1 dated November 23, consulted December 7, 2026."
    },
    {
      "label": "MarketplaceBeta paired grading worksheet",
      "href": "/research/agent-rubric-crossover-2026-12-07.sql",
      "context": "December 7, 2026. Six fictional paired listings scored under two release rules."
    },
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
