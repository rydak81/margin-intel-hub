import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  slug: 'ai-in-ecommerce-2026-agentic-commerce-archive-study',
  seoTitle: 'Agentic commerce 2026: source-mix audit',
  metaDescription:
    'A matched-domain audit finds a 2026 source-mix reversal in agentic-commerce coverage, then turns four Q4 platform changes into an operator workflow.',
  headline:
    'Agentic commerce in 2026: the summer source-mix reversal and an operator readiness audit',
  dek: 'Across 11 publishing domains present in every full quarter, raw agentic-title share fell from 2.94% to 1.41% in summer while equal-weighted domain share rose from 4.09% to 6.78%. The reversal changes how operators should read the news—and how they should prepare product feeds for Shopify and Google checkout.',
  publishedOn: '2026-12-18',
  updatedOn: '2026-12-18',
  author: 'MarketplaceBeta Research',
  reviewMode: 'automated',
  readTime: '11 min',
  tags: ['Original research', 'Ecommerce AI', '2026 in review'],
  takeaway:
    'Do not read headline volume as verified merchant demand. In the matched-domain cohort, the raw and source-balanced measures moved in opposite directions in summer 2026. Use the archive as a monitoring signal, then base action on current platform controls: audit Shopify Agentic Storefronts, Google Merchant Center feed accuracy and SKU contribution floors before Q1 2027 fee resets layer on top.',
  forecastIds: ['F3', 'F7', 'F12'],
  newsletterSource: 'campaign_kw_ai_ecom_2026',
  sections: [
    {
      id: 'decision-first',
      title: 'Decision First: bottom-line operator call',
      paragraphs: [
        '[Observed] Across 8,378 archive rows through 2026-12-18T10:00Z, the current eligibility, relevance-score, deduplication and operator-policy gates left 7,312 eligible titles across 30 domains. The stable title rules found 716 AI titles and 170 agentic-commerce titles. For the quarter comparison, 11 domains contributed at least five eligible titles in Spring, Summer and Fall. Raw agentic share fell 1.53 percentage points from Spring to Summer, while the equal-weighted domain share rose 2.69 points. [Hypothesis] The immediate operator risk is not headline volume; it is default-on checkout settings, compare-at visibility and feed-driven UCP checkout landing before January 2027 fee resets.',
        'Audit your Shopify Agentic Storefronts ChatGPT toggle, verify compare-at markdowns and inventory accuracy in Shopify Catalog and Google Merchant Center, and stress-test SKU margin floors for AI-channel fees before January 2027. This deep dive follows our [2026 archive year-in-review](/intelligence/analysis/2026-ecommerce-archive-year-in-review) and pairs with our live [Shopify ChatGPT checkout fee breakdown](/intelligence/analysis/shopify-ai-channel-fees-chatgpt-checkout-2026), [Intelligence hub](/intelligence), and [Intelligence Dossier](/intelligence/dossier).',
      ],
    },
    {
      id: 'key-evidence',
      title: 'Key evidence table',
      paragraphs: [
        'Every substantive claim below carries an explicit evidence label: [Observed] for primary official docs or audited archive rows, [Reported] for third-party telemetry or media studies with source count, [Hypothesis] for operator-impact inference, and [Forecast] for calls tracked on our [12-forecast scorecard](/intelligence/forecasts). Cutoff for all archive queries and official page re-reads: 2026-12-18T10:00Z.',
      ],
      table: {
        caption: 'Audited 2026 archive findings and primary official AI/agentic commerce changes (checked 2026-12-18)',
        headings: ['Claim', 'Label', 'Evidence / Sources', 'Cutoff'],
        rows: [
          [
            'After the current eligibility and operator-policy gates, 7,312 of 8,378 archive rows remained across 30 domains. A title-only, whole-word classifier found 716 AI titles (9.79%) and 170 agentic titles (2.32%).',
            '[Observed]',
            'MarketplaceBeta 2026 archive audit. Rules and aggregate result: [/research/agentic-commerce-archive-2026/aggregate.json](/research/agentic-commerce-archive-2026/aggregate.json).',
            '2026-12-18T10:00Z',
          ],
          [
            'Among 11 domains with at least five eligible titles in every full quarter, Spring-to-Summer raw share fell from 2.94% to 1.41% while equal-weighted domain share rose from 4.09% to 6.78%. Fall moved the other way: 3.31% raw and 4.59% equal-weighted.',
            '[Observed]',
            'Matched-domain audit; every included domain appears in all three periods and clears the same five-title minimum.',
            '2026-12-18T10:00Z',
          ],
          [
            'Shopify renamed direct checkout to agentic checkout across AI channels and enabled ChatGPT checkout by default for eligible stores with auto-enable on (Nov 23, 2026), added automatic chargeback authorization records (Nov 25, 2026), and exposed compare-at prices to agents (Oct 9, 2026).',
            '[Observed]',
            'Shopify Changelog: [Manage agentic checkout for ChatGPT](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt), [Agentic chargeback evidence](https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders), [Compare-at prices](https://changelog.shopify.com/posts/compare-at-prices-now-displayed-to-agentic-channels).',
            '2026-12-18T10:00Z',
          ],
          [
            'Google rolled out Universal Commerce Protocol (UCP) direct checkout via Google Pay on U.S. YouTube Ads (mobile and TV) through Demand Gen and Performance Max, expanding platform onboarding to BigCommerce, Salesforce, Stripe, and all eligible Shopify merchants in the U.S., Canada, and Australia.',
            '[Observed]',
            'Google Official Blog (Dec 10, 2026): [Bringing UCP direct checkout to YouTube Ads and beyond](https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/).',
            '2026-12-18T10:00Z',
          ],
          [
            'On Cyber Monday 2026 ($15.6B U.S. online spend, +9.5% YoY; Cyber Week $48.6B, +9.9% YoY), AI-referred retail traffic rose 91% YoY (+1,373% over two years) and converted 72% better than non-AI traffic (up from +17% in 2025), with 103% higher revenue per visit.',
            '[Reported]',
            'Adobe Analytics Cyber Monday 2026 release (Dec 1, 2026; 1 primary analytics source covering >1T U.S. retail visits): [Adobe Newsroom](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record).',
            '2026-12-18T10:00Z',
          ],
        ],
      },
    },
    {
      id: 'archive-quarterly',
      title: 'The summer source-mix reversal',
      paragraphs: [
        '[Observed] Headline volume alone is a misleading indicator of merchant demand, ad spend or sales. It is also vulnerable to source mix: one high-output publisher contributes more rows than a lower-frequency specialist. The matched-domain view holds the source cohort constant, then averages each domain\'s agentic-title share so every outlet receives the same weight.',
        '[Observed] The two measures reversed direction twice. From Spring to Summer, raw share fell from 52 of 1,766 titles (2.94%) to 35 of 2,480 (1.41%), while equal-weighted share rose from 4.09% to 6.78%. From Summer to Fall, raw share rose to 56 of 1,692 titles (3.31%), while equal-weighted share fell to 4.59%. The archive therefore supports a source-composition warning, not a claim that merchant adoption rose or fell.',
      ],
      figure: {
        src: '/research/agentic-commerce-archive-2026/source-mix-reversal.svg',
        alt: 'Grouped bars show raw agentic-title share falling from 2.94% in Spring to 1.41% in Summer while equal-weighted domain share rises from 4.09% to 6.78%, before the directions reverse in Fall.',
        caption: 'Matched cohort: 11 domains with at least five eligible titles in Spring, Summer and Fall 2026. Equal weighting prevents a high-volume publisher from dominating the direction.',
      },
      table: {
        caption: 'Agentic-commerce title coverage in the fixed 11-domain cohort (cutoff 2026-12-18T10:00Z)',
        headings: ['Period', 'Eligible titles', 'Agentic titles', 'Raw share', 'Equal-weighted domain share'],
        rows: [
          ['Spring (Mar–May)', '1,766', '52', '2.94%', '4.09%'],
          ['Summer (Jun–Aug)', '2,480', '35', '1.41%', '6.78%'],
          ['Fall (Sep–Nov)', '1,692', '56', '3.31%', '4.59%'],
        ],
      },
    },
    {
      id: 'platform-concentration',
      title: 'No platform split from stored feed tags',
      paragraphs: [
        '[Observed] This piece does not split the 716 AI-title matches into Amazon, Walmart, Shopify, eBay, TikTok Shop or Etsy counts. Stored feed tags on archive rows are source defaults rather than a reading of each title, summary or body, so they are not used as platform totals.',
        '[Hypothesis] Until TikTok Shop and Etsy ship formal external agent-checkout integrations, operator AI-checkout work in Q1 2027 remains centered on Shopify, Google Merchant Center (UCP), Amazon catalog hygiene, and Walmart listing readiness—see our [Amazon fee hub](/fees/amazon), [Walmart fee hub](/fees/walmart), and [fee changelog](/fees/changelog) for the underlying margin baselines.',
      ],
    },
    {
      id: 'checkout-shifts',
      title: 'Four operational agentic-checkout changes verified in Q4 2026',
      paragraphs: [
        '[Observed] While the archive measures publishing attention, the operational plumbing behind agentic orders changed four times in ten weeks. On October 9, 2026, Shopify began sharing compare-at prices with AI shopping agents through Shopify Catalog, meaning agents can compare markdowns directly rather than seeing only current price. On November 23, 2026, Shopify renamed direct checkout to agentic checkout across AI channels and turned ChatGPT checkout on by default for eligible stores with auto-enable settings active.',
        '[Observed] Two days later, on November 25, 2026, Shopify began automatically attaching a Payment authorization record—including the customer\'s assistant spending limit, checkout approval, and assistant name when known—to chargeback responses on agentic orders. Then on December 10, 2026, Google rolled out Universal Commerce Protocol (UCP) direct checkout via Google Pay on U.S. YouTube Ads (mobile and living-room TV) through Demand Gen and Performance Max, with merchants remaining merchant of record and onboarding expanding across Shopify (U.S., Canada, Australia), BigCommerce, Salesforce, and Stripe.',
        '[Hypothesis] Together, these four updates turn agentic commerce from a passive discovery channel into an active order-entry and dispute workflow. If your store leaves auto-enable on without checking fee impact, stale compare-at prices, or missing product facts, agents can either misprice your margin or drop your SKU before checkout—a failure mode we documented in our [Shopify AI knowledge-base audit](/intelligence/analysis/shopify-ai-knowledge-base-published-facts-audit) and [shopping-agent missing-requirement test](/intelligence/analysis/shopping-agent-missing-requirement-test).',
      ],
    },
    {
      id: 'forecast-watch',
      title: 'Forecast scorecard watch (F3, F7, F12)',
      paragraphs: [
        'Three open calls on the [MarketplaceBeta forecast scorecard](/intelligence/forecasts) track AI and agentic commerce directly. None are resolved today; below is the current confirm/kill read as of 2026-12-18T10:00Z.',
      ],
      bullets: [
        '[Forecast] F3 (resolve by 2027-01-31): "AI-referred retail traffic at least doubles YoY during Cyber Week, and its conversion premium stays ≥25%." Status: Mixed watch. [Reported] Adobe\'s Dec 1 Cyber Monday release (1 primary analytics source) showed AI traffic converting 72% better than non-AI traffic (clearing the ≥25% confirm bar by a wide margin), but Cyber Monday AI traffic grew 91% YoY—below the 100% doubling threshold. Confirm trigger: full 5-day Cyber Week Adobe telemetry showing ≥100% YoY AI traffic growth alongside ≥25% conversion premium. Kill trigger: full Cyber Week AI traffic below 100% YoY or conversion premium compressing below 25%.',
        '[Forecast] F7 (resolve by 2027-04-30): "At least one additional top-10 US marketplace (Amazon excluded) signs a formal agent-access integration (UCP, ACP successor, or equivalent)." Status: Open, constructive direction. [Observed] Google\'s Dec 10 UCP expansion added storefront and payment platforms (BigCommerce, Salesforce, Stripe, broader Shopify) rather than a new top-10 U.S. marketplace signing an agent-access integration. Confirm trigger: formal UCP/ACP or equivalent announcement by a top-10 non-Amazon U.S. marketplace (e.g., Walmart, Target, eBay, Etsy). Kill trigger: industry-wide agent blocking following Amazon\'s lead.',
        '[Forecast] F12 (resolve by 2027-10-31): "Agentic commerce exceeds 2% of US e-commerce sessions by October 2027." Status: Unchanged. [Observed] Archive domain share measures publisher attention, not session share, and Adobe\'s Dec 1 release did not publish total U.S. session share. Confirm trigger: Adobe or Contentsquare session-share data exceeding 2% by October 2027. Kill trigger: platform-wide agent blocking or stagnant session share below 2%.',
      ],
    },
    {
      id: 'operator-actions',
      title: 'Concrete operator actions this week',
      paragraphs: [
        '[Hypothesis] Treat Q4 2026 agentic updates as a pre-January operational hygiene checklist rather than a reason to chase unverified volume.',
      ],
      bullets: [
        'Margin protection: Open Shopify Admin → Agentic Storefronts → ChatGPT and verify whether agentic checkout was enabled by default on Nov 23. Model channel fee impact per SKU using our [Shopify ChatGPT checkout fee analysis](/intelligence/analysis/shopify-ai-channel-fees-chatgpt-checkout-2026) and exclude thin-margin SKUs where an added AI checkout fee breaks your floor.',
        'Bids & retail media: If you run Google Demand Gen or Performance Max campaigns on YouTube Ads, audit whether UCP direct checkout is active via Google Merchant Center and separate UCP-assisted conversions from standard web clicks before raising bids.',
        'Fulfillment & disputes: Confirm your Shopify Catalog compare-at prices match live storefront markdowns so agents do not quote stale discounts, and verify your operations team knows Shopify now auto-attaches agent authorization records to chargeback responses (Nov 25 update).',
        'Launch & parity checklist: Audit structured product facts (dimensions, compatibility, warranty, return window) across Amazon, Walmart, Shopify, eBay, Etsy, and TikTok Shop so both human buyers and shopping agents see consistent terms, with extra attention on Shopify agentic checkout and Google Merchant Center feeds, where the Q4 2026 tooling changes landed.',
      ],
    },
    {
      id: 'ai-implementation-kit',
      title: 'Turn the finding into a private SKU exception queue',
      paragraphs: [
        '[Hypothesis] The useful automation is not an agent that predicts sales from headlines. It is an exception agent that reconciles current SKU economics and feed facts before an AI channel can quote or sell the item. Download the [AI build prompt](/research/agentic-commerce-archive-2026/build-prompt.txt), the [hypothetical operator input](/research/agentic-commerce-archive-2026/operator-example.json), the deterministic [readiness checker](/research/agentic-commerce-archive-2026/readiness.py) and its [known-answer output](/research/agentic-commerce-archive-2026/expected.json). Keep real catalog exports private.',
        '[Observed] The generic test checks three hypothetical SKUs. It flags two: SKU-ALPHA falls below the supplied 12% contribution floor after a hypothetical 3% agentic-channel fee; SKU-BRAVO clears the floor but has compare-at, inventory and required-attribute mismatches; SKU-CHARLIE clears all five checks. This verifies the arithmetic and routing logic only. It is not a test of traffic, conversion or revenue.',
      ],
      bullets: [
        'Use merchant-supplied fee scenarios, not an assumed universal agentic-commerce rate.',
        'Order the queue by negative contribution, below-floor contribution, feed mismatches and missing product facts.',
        'Require a human or authorized business rule to approve price, inventory or channel-setting changes.',
        'Save the input snapshot, result and decision so the next run can identify what changed.',
      ],
    },
    {
      id: 'method-limits',
      title: 'Method limits & exclusions',
      paragraphs: [
        '[Observed] Archive cutoff: 2026-12-18T10:00:00Z (covering publication timestamps from 2026-01-01T00:00:00Z through cutoff). The fixed cohort requires relevant=true, relevance score at least 40, the current operator-editorial-policy gate, exact-source-URL deduplication and the existing Marketplace Pulse archive exclusion. From 8,378 raw rows, 7,312 eligible unique titles remained across 30 domains. The AI title rule matches the whole word AI or the phrase artificial intelligence. The agentic rule matches the whole word agentic, AI agent(s), shopping agent(s) or agent commerce.',
        '[Observed] Ingestion baseline caveats: January and February reflect archive ramp-up and December is incomplete at the cutoff, so none is included in the matched-quarter comparison. The article makes no month-to-month volume claim. The quarter table is restricted to the same 11 domains and the same five-title minimum in every period.',
        '[Observed] Measurement limit: Archive counts and equal-weighted domain shares measure trade and platform publishing attention, not verified merchant revenue, ad spend or session share. Adobe\'s Dec 1 release is a single primary analytics source and reports Cyber Monday AI traffic growth (+91% YoY), not full five-day Cyber Week AI traffic growth. Platform-by-platform article counts are omitted. AI-assisted research and review.',
        'Citation and reuse: cite MarketplaceBeta, the article title, the 2026-12-18 cutoff, the [aggregate evidence file](/research/agentic-commerce-archive-2026/aggregate.json) and the public-safe [aggregate SQL](/research/agentic-commerce-archive-2026/method.sql). Reuse the aggregate and prompt with attribution; do not republish third-party source text. The chart is a public-safe rendering of the aggregate, not a copy of a source graphic.',
      ],
    },
    {
      id: 'faq',
      title: 'Frequently asked questions',
      paragraphs: [],
      bullets: [
        'Did agentic-commerce coverage drop in Summer 2026? [Observed] The answer depends on weighting. In the fixed 11-domain cohort, raw share fell from 2.94% to 1.41%, while equal-weighted domain share rose from 4.09% to 6.78%. That reversal is evidence of source-mix sensitivity, not merchant adoption.',
        'Does Adobe\'s Cyber Monday 2026 report confirm MarketplaceBeta Forecast F3? [Reported] Not yet. Adobe reported a 72% conversion premium for AI-referred traffic on Cyber Monday (well above F3\'s 25% bar), but Cyber Monday AI traffic rose 91% YoY—below the 100% doubling threshold—leaving full Cyber Week telemetry to decide F3 by 2027-01-31.',
        'Is ChatGPT agentic checkout turned on automatically for Shopify stores? [Observed] Per Shopify\'s Nov 23, 2026 changelog, agentic checkout for ChatGPT is enabled by default for eligible stores that have "Manage for me" or "Automatically enable new channels" turned on; merchants can opt out under Agentic Storefronts in Shopify Admin.',
        'Who is the merchant of record on Google UCP YouTube Ads checkout? [Observed] Per Google\'s Dec 10, 2026 UCP announcement, retailers remain the merchant of record on UCP-powered checkout and keep direct customer relationships.',
      ],
    },
  ],
  sources: [
    {
      label: 'Adobe Newsroom: U.S. Cyber Monday 2026 Hits Record $15.6B (Dec 1, 2026)',
      href: 'https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record',
      context: 'Primary holiday telemetry for Cyber Monday spend ($15.6B, +9.5% YoY), Cyber Week spend ($48.6B, +9.9% YoY), AI traffic (+91% YoY), conversion premium (+72%), and revenue per visit (+103%). Re-read 2026-12-18.',
    },
    {
      label: 'Google Official Blog: Bringing UCP direct checkout to YouTube Ads and beyond (Dec 10, 2026)',
      href: 'https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/',
      context: 'Primary announcement for UCP direct checkout on U.S. YouTube Ads (mobile and TV) via Demand Gen and Performance Max, merchant-of-record terms, and platform onboarding across Shopify, BigCommerce, Salesforce, and Stripe. Re-read 2026-12-18.',
    },
    {
      label: 'Shopify Changelog: Manage agentic checkout for ChatGPT (Nov 23, 2026)',
      href: 'https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt',
      context: 'Primary documentation for renaming direct checkout to agentic checkout, default-on behavior for eligible stores with auto-enable settings, and opt-out path in Agentic Storefronts. Re-read 2026-12-18.',
    },
    {
      label: 'Shopify Changelog: Get more evidence for chargebacks on Agentic orders (Nov 25, 2026)',
      href: 'https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders',
      context: 'Primary documentation for automatic Payment authorization records (customer spending limit, checkout approval, assistant name) attached to agentic order chargeback responses. Re-read 2026-12-18.',
    },
    {
      label: 'Shopify Changelog: Compare-at prices now shared to agentic channels (Oct 9, 2026)',
      href: 'https://changelog.shopify.com/posts/compare-at-prices-now-displayed-to-agentic-channels',
      context: 'Primary documentation for sharing compare-at markdown prices with AI shopping agents through Shopify Catalog and the admin toggle. Re-read 2026-12-18.',
    },
  ],
}
