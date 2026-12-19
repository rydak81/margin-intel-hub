import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  slug: 'amazon-seller-fee-policy-trends-2026-archive-review',
  seoTitle: 'Amazon seller fee & policy trends 2026',
  metaDescription:
    'Audited 2026 archive of 7,394 headlines shows why Amazon fee spikes came from aggregators while policy titles grew nearly 4x and 2027 costs stack.',
  headline:
    'Amazon seller fee and policy trends in 2026: archive audit and Q1 2027 cost stack',
  dek: 'Across 7,394 eligible 2026 ecommerce headlines from 30 domains, syndicated aggregator feeds drove 54.84% of Amazon fee titles while direct-publisher fee coverage stayed steady and policy coverage nearly quadrupled. Beneath the noise, Amazon built a five-date fee and capacity stack running from April 2026 into February 2027.',
  publishedOn: '2026-12-19',
  updatedOn: '2026-12-19',
  author: 'MarketplaceBeta Research',
  reviewMode: 'automated',
  readTime: '10 min',
  tags: ['Original research', 'Amazon', '2026 in review'],
  takeaway:
    'Do not confuse syndicated fee-headline spikes with the real cadence of Amazon margin pressure. Model all five dated cost layers—the 3.5% fuel surcharge, Jan 7 AWD capacity limits, Jan 15 FBA fulfillment rates (+$0.19 average), and Feb 1 storage, low-inventory, returns, and AWD/MCD surcharge rules—at the SKU level before Q1 2027 begins.',
  forecastIds: ['F5', 'F11'],
  newsletterSource: 'campaign_kw_amazon_2026_review',
  sections: [
    {
      id: 'decision-first',
      title: 'Decision First: bottom-line operator call',
      paragraphs: [
        '[Observed] Across 7,394 eligible 2026 headlines from 30 domains through 2026-12-19T10:00Z, Amazon fee headlines spiked in April (47 titles) largely because one aggregator domain supplied 70.21% of Spring cohort fee items, whereas direct-publisher fee coverage held steady and Amazon policy coverage rose from 0.33% to 1.27% raw share between Spring and Fall. [Hypothesis] Operators should ignore headline-volume swings and instead re-underwrite SKU contribution margins before January 7, January 15, and February 1, 2027, when Amazon stacks AWD capacity enforcement, an average +$0.19 FBA fulfillment increase, and restructured storage, low-inventory, and surcharge rules on top of zero headline referral-rate changes.',
      ],
    },
    {
      id: 'key-evidence',
      title: 'Key evidence table',
      paragraphs: [
        'Every substantive claim below carries an explicit evidence label: [Observed] for primary Amazon documentation or audited archive rows, [Reported] for secondary trade reporting with domain count, [Hypothesis] for operator-impact inference, and [Forecast] for logged calls tracked on our [12-forecast scorecard](/intelligence/forecasts). All archive queries and primary source re-reads use cutoff 2026-12-19T10:00Z. This deep dive follows our [2026 archive year-in-review](/intelligence/analysis/2026-ecommerce-archive-year-in-review) and pairs with our [Amazon fees hub](/fees/amazon), [Fee changelog](/fees/changelog), [Intelligence hub](/intelligence), and [Intelligence Dossier](/intelligence/dossier).',
      ],
      table: {
        caption: 'Audited 2026 archive findings and primary Amazon 2026–2027 fee/policy evidence (cutoff 2026-12-19T10:00Z)',
        headings: ['Claim', 'Label', 'Evidence / Sources', 'Cutoff'],
        rows: [
          [
            'Full-year archive screened 8,405 rows to 7,394 unique eligible titles across 30 domains; 1,147 titles (22 domains) covered Amazon.',
            '[Observed]',
            'MarketplaceBeta 2026 archive audit (750 ineligible, 40 editorial-policy source exclusions, 221 duplicates removed).',
            '2026-12-19T10:00Z',
          ],
          [
            'In the matched 11-domain cohort, raw Amazon share dipped in Summer (16.88% → 11.81% → 17.45%) while equal-weighted domain share rose every window (22.11% → 24.60% → 26.89%).',
            '[Observed]',
            'Matched 11-domain cohort (≥5 eligible titles each in Spring, Summer, and Fall 2026).',
            '2026-12-19T10:00Z',
          ],
          [
            'A single syndicated aggregator supplied 68 of 124 full-year Amazon fee titles (54.84%) and 33 of 47 Spring cohort fee titles (70.21%).',
            '[Observed]',
            'MarketplaceBeta 2026 archive domain-concentration audit; removing that single syndicated aggregator leaves 10 direct domains with 14 Spring, 14 Summer, and 10 Fall fee titles.',
            '2026-12-19T10:00Z',
          ],
          [
            'Amazon policy/compliance titles in the 11-domain cohort rose nearly 4x raw (0.33% → 0.53% → 1.27%) and over 5x equal-weighted (0.22% → 0.62% → 1.20%) from Spring to Fall.',
            '[Observed]',
            'Matched 11-domain cohort: 6 Spring, 13 Summer, and 21 Fall Amazon policy/enforcement titles.',
            '2026-12-19T10:00Z',
          ],
          [
            'Amazon 2027 US FBA fulfillment fees rise by an average of $0.19 per unit (~0.8% of average selling price) on Jan 15, 2027, with the April 2026 FBA fuel and logistics surcharge held unchanged and no headline referral-rate increase.',
            '[Observed]',
            'Amazon Selling Partners Nov 5, 2026 letter by Sunny Jain (sellingpartners.aboutamazon.com/update-to-us-referral-and-fulfillment-by-amazon-fees-for-2027) and Sell on Amazon US pricing page (sell.amazon.com/pricing).',
            '2026-12-19T10:00Z',
          ],
          [
            'Effective Feb 1, 2027, Amazon eliminates the storage utilization surcharge, merges aged inventory into a single age-based monthly storage rate, and shifts low-inventory-level assessment to four weeks before and four weeks after assessment (<28 days of supply).',
            '[Observed]',
            'Amazon Selling Partners Nov 5, 2026 letter (re-read 2026-12-19).',
            '2026-12-19T10:00Z',
          ],
          [
            'Starting Feb 1, 2027, Amazon expands its 3.5% fuel and logistics surcharge to US transportation fees for AWD and Multi-Channel Distribution (MCD).',
            '[Reported]',
            'Supply Chain Dive (1 domain, published Nov 17, 2026, citing Amazon seller documentation; re-read 2026-12-19).',
            '2026-12-19T10:00Z',
          ],
          [
            'Forecast F5 (no headline referral increase, net cost raised via surcharge/restructure layering) shows confirming evidence; F11 (consolidated multichannel default stack) remains open.',
            '[Forecast]',
            'MarketplaceBeta 12-forecast scorecard (/intelligence/forecasts): F5 resolve-by 2027-04-30; F11 resolve-by 2028-10-31.',
            '2026-12-19T10:00Z',
          ],
        ],
      },
    },
    {
      id: 'archive-source-mix',
      title: 'What the 2026 archive actually shows when every domain gets one vote',
      paragraphs: [
        '[Observed] Across the full year through 2026-12-19T10:00Z, 1,147 of 7,394 eligible headlines (15.51% raw share) across 22 of 30 unique domains referenced Amazon, FBA, AWD, or Seller Central. Within that Amazon slice, 124 titles across 13 domains covered fees, surcharges, storage, or pricing; 222 titles across 15 domains covered FBA, AWD, fulfillment, capacity, or returns; and 65 titles across 10 domains covered policy, compliance, enforcement, or account rules.',
        '[Observed] Raw monthly volume is not a clean trend line. January (77 eligible titles across 2 domains) and February (114 titles across 8 domains) reflect early-year feed ramp, September dipped to 355 titles across 14 domains, and the October 12–18 window (97 eligible titles, 17 Amazon) is excluded from trend interpretation under our editorial baseline policy. To compare seasons fairly, we isolated the 11 domains that supplied at least five eligible headlines in each complete 90-day window: Spring (March 1–May 29), Summer (June 1–August 29), and Fall (September 1–November 29).',
        '[Observed] Inside that matched 11-domain cohort, two divergences jump off the page. First, raw Amazon share dropped 5.07 percentage points from Spring (16.88%) to Summer (11.81%) before rebounding in Fall (17.45%)—solely because high-volume freight and trade feeds expanded the Summer denominator to 2,431 total headlines. When each of the 11 domains receives an equal weight, Amazon share climbed steadily across every window: 22.11% in Spring, 24.60% in Summer, and 26.89% in Fall.',
        '[Observed] Second, the apparent April fee-news shock (47 Amazon fee titles in April alone, driving Spring raw fee share to 2.61%) was heavily concentrated in a single syndicated aggregator, which supplied 68 of 124 full-year Amazon fee titles (54.84%), 33 of 47 Spring cohort fee titles (70.21%), and 17 of 27 Fall cohort fee titles (62.96%). Removing that aggregator leaves 10 direct-publisher domains whose Amazon fee coverage barely moved across the year: 14 titles in Spring (0.94% raw, 1.56% equal-weighted), 14 in Summer (0.66% raw, 1.98% equal-weighted), and 10 in Fall (0.71% raw, 1.90% equal-weighted). Meanwhile, Amazon policy and enforcement coverage rose in both raw and equal-weighted terms every window—from 6 titles in Spring (0.33% raw, 0.22% equal-weighted) to 13 in Summer (0.53% raw, 0.62% equal-weighted) and 21 in Fall (1.27% raw, 1.20% equal-weighted).',
      ],
      table: {
        caption: 'Matched 11-domain seasonal cohort (Spring Mar 1–May 29, Summer Jun 1–Aug 29, Fall Sep 1–Nov 29, 2026) and 10-domain direct-publisher sensitivity check',
        headings: [
          'Window',
          'Cohort domains',
          'Eligible titles',
          'Amazon raw / equal-wt',
          'Amazon fee raw / equal-wt',
          'Amazon fulfillment raw / equal-wt',
          'Amazon policy raw / equal-wt',
        ],
        rows: [
          ['Spring (all matched)', '11', '1,801', '16.88% / 22.11%', '2.61% / 2.40%', '4.16% / 3.32%', '0.33% / 0.22%'],
          ['Summer (all matched)', '11', '2,431', '11.81% / 24.60%', '0.70% / 1.89%', '2.84% / 3.29%', '0.53% / 0.62%'],
          ['Fall (all matched)', '11', '1,650', '17.45% / 26.89%', '1.64% / 2.37%', '2.18% / 2.65%', '1.27% / 1.20%'],
          ['Spring (ex single syndicated aggregator)', '10', '1,496', '12.10% / 20.28%', '0.94% / 1.56%', '—', '—'],
          ['Summer (ex single syndicated aggregator)', '10', '2,129', '8.92% / 23.84%', '0.66% / 1.98%', '—', '—'],
          ['Fall (ex single syndicated aggregator)', '10', '1,409', '12.56% / 24.97%', '0.71% / 1.90%', '—', '—'],
        ],
      },
    },
    {
      id: 'cost-stack-timeline',
      title: 'The 2026-to-Q1-2027 Amazon cost stack behind the headlines',
      paragraphs: [
        '[Hypothesis] Headline volume never equals merchant margin impact, and 2026 proved why: while syndicated fee stories spiked in April and faded over summer, Amazon assembled a five-step structural cost and capacity calendar that hits sellers consecutively between October 2026 and February 2027 without raising headline referral percentages.',
        '[Observed] In April 2026, Amazon introduced the 3.5% FBA fuel and logistics surcharge. In his November 5, 2026 seller letter, Worldwide FBA VP Sunny Jain confirmed that fuel and line-haul trucking costs remained elevated and that the FBA fuel and logistics surcharge stays unchanged into 2027. [Reported] Supply Chain Dive (1 domain, Nov 17, 2026) reported that starting February 1, 2027, Amazon expands that same 3.5% surcharge to US transportation fees for Amazon Warehousing and Distribution (AWD) and Multi-Channel Distribution (MCD).',
        '[Observed] Between October 15, 2026 and January 14, 2027, holiday peak FBA fulfillment fees sit on top of the 3.5% surcharge—modeled in our [2026 holiday peak fees page](/fees/amazon/holiday-peak-2026) and [holiday peak surcharge breakdown](/intelligence/analysis/amazon-holiday-peak-fees-2026-fba-surcharge). Then three separate Q1 2027 dates trigger in 25 days: January 7 brings enforced [AWD capacity limits](/intelligence/analysis/amazon-awd-capacity-limits-jan-7-2027); January 15 activates [2027 US FBA fulfillment fee changes](/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory) (an average increase of $0.19 per unit, or roughly 0.8% of average selling price); and February 1 combines the elimination of the storage utilization surcharge, a unified age-based monthly storage rate replacing the separate aged inventory surcharge, the revised four-weeks-before-and-after low-inventory-level assessment (<28 days of supply), and [oversize returns processing fee size-tier updates](/intelligence/analysis/amazon-returns-processing-fee-2027-size-tiers).',
      ],
      table: {
        caption: 'Amazon 2026–Q1 2027 structural fee and capacity dates (no headline referral-rate increase)',
        headings: ['Effective date', 'Mechanism', 'Verified rule', 'Label'],
        rows: [
          ['Apr 2026 (ongoing)', 'FBA fuel & logistics surcharge', '3.5% surcharge introduced on FBA fulfillment; confirmed unchanged for 2027 in Nov 5 letter.', '[Observed]'],
          ['Oct 15, 2026 – Jan 14, 2027', 'Holiday peak FBA fulfillment', 'Seasonal per-unit step-up (+$0.19–$0.22 small standard; +$0.24–$0.54 large standard) plus 3.5% surcharge.', '[Observed]'],
          ['Jan 7, 2027', 'AWD capacity limits', 'Capacity limits enforced on AWD as a distinct pool alongside FBA capacity.', '[Observed]'],
          ['Jan 15, 2027', '2027 US FBA fulfillment rates', 'Average +$0.19/unit (~0.8% of ASP); varies by size, weight, and price tier; referral rates unchanged.', '[Observed]'],
          ['Feb 1, 2027', 'Storage, low-inventory & returns', 'Storage utilization surcharge removed; aged inventory merged into age-based storage; low-inventory tests 4 weeks before & after (<28 days); oversize returns tiers reset.', '[Observed]'],
          ['Feb 1, 2027', 'AWD & MCD surcharge expansion', '3.5% fuel and logistics surcharge expands to US AWD and MCD transportation fees.', '[Reported]'],
        ],
      },
    },
    {
      id: 'forecast-scorecard-watch',
      title: 'Forecast scorecard watch: F5 and F11',
      paragraphs: [
        '[Forecast] On our [12-forecast scorecard](/intelligence/forecasts), two logged calls map directly to this 2026 Amazon review. Neither has reached its resolve-by date, and we publish dated hit/miss criteria only.',
      ],
      bullets: [
        'F5 (resolve by 2027-04-30): "Amazon\'s 2027 US fee announcement contains no headline referral increase but raises net cost via surcharge/restructure layering." Confirming indicator: Seller Central fee notice showing unchanged headline referral percentages alongside net per-unit or surcharge increases. Kill indicator: a flat, surcharge-free schedule. Status as of 2026-12-19: [Observed] confirming evidence hit on Nov 5, 2026 (no headline referral increase, +$0.19 average FBA fulfillment increase, 3.5% fuel surcharge retained, storage/low-inventory restructured); formal scoring remains open through 2027-04-30 to capture any Q1 fee revisions.',
        'F11 (resolve by 2028-10-31): "Consolidated multichannel operation (one console + one fulfillment network serving ≥3 channels) becomes the default stack for new multichannel sellers, with Amazon\'s offering a top-2 provider." Confirming indicator: seller surveys and MCF adoption disclosures. Kill indicator: antitrust action or seller boycott of cross-channel data sharing. Status as of 2026-12-19: unchanged / open; [Reported] expanding the 3.5% fuel surcharge to US MCD and AWD transportation fees on Feb 1, 2027 is a cost-friction signal to monitor alongside MCF adoption.',
      ],
    },
    {
      id: 'concrete-actions',
      title: 'Concrete actions for operators before January 7',
      paragraphs: [
        '[Hypothesis] Because the 2027 changes punish slow-turning inventory, oversized returns, and unmonitored capacity pools more than fast-turning standard SKUs, broad across-the-board price hikes are the wrong default. Run these four operational checks before January 7, 2027:',
      ],
      bullets: [
        'Margin protection: Export SKU-level unit economics from Profit Analytics (Fee Change Comparison) and compare Jan 14 peak rates against Jan 15 2027 rates plus the retained 3.5% fuel surcharge. Flag any SKU whose contribution margin drops below your floor after the +$0.19 average fulfillment shift or Feb 1 oversize returns tier change.',
        'Bids and ad pacing: Recalculate break-even ACoS and TACoS per SKU using post-Jan 15 net fees rather than 2026 non-peak tables. Pause or cap broad-match spend on SKUs with <28 days of supply so ad-driven velocity spikes do not trigger low-inventory fees under the Feb 1 four-week forward/backward window.',
        'Fulfillment and capacity: Audit both FBA and AWD capacity pools ahead of Jan 7 AWD enforcement. Liquidate or remove inventory approaching the 6-month age threshold before Feb 1, when aged inventory merges into the higher age-based monthly storage tiers, and re-model AWD/MCD inbound transport with the reported 3.5% surcharge.',
        'Launch and compliance checklist: Because direct-publisher policy and enforcement coverage rose nearly 4x in the archive from Spring to Fall, audit Brand Registry, compliance documentation, and packaging dimensions (especially near size-tier boundaries) before locking Q1 2027 replenishment orders.',
      ],
    },
    {
      id: 'method-limits',
      title: 'Method limits and exclusions',
      paragraphs: [
        '[Observed] Archive cutoff: 2026-12-19T10:00:00Z (UTC). Starting from 8,405 records dated 2026-01-01T00:00:00Z through 2026-12-19T10:00:00Z, we excluded 750 ineligible records (not marked relevant, relevance score below 5, or missing title/URL), 40 records under our editorial source-exclusion policy, and 221 duplicate records. Deduplication key: normalized (domain, lowercase single-space trimmed title), retaining the earliest published_at and record id. Final audited dataset: 7,394 unique eligible headlines across 30 unique domains.',
        '[Observed] Ingestion baseline gaps and exclusions: January (77 titles, 2 domains) and February (114 titles, 8 domains) reflect early-year source onboarding; September dropped to 355 titles; October 12–18 (97 eligible titles, 17 Amazon) is excluded from any trend claim. Keyword classification uses deterministic title regex rules (Amazon/FBA/AWD/Seller Central intersected with fee/surcharge, fulfillment/capacity/returns, or policy/compliance terms) rather than full-body NLP, so articles discussing Amazon fees only in body copy are undercounted.',
        '[Observed] Headline volume, domain share, and coverage spikes measure publisher attention—never verified merchant demand, ad spend, GMV, or seller profitability. Every rate and effective date in this analysis comes from re-reading primary Amazon documentation or explicitly labeled secondary trade reporting on 2026-12-19, not from archive headline counts.',
      ],
    },
    {
      id: 'faq',
      title: 'Frequently asked questions',
      paragraphs: [],
      bullets: [
        'Did Amazon raise headline US referral fee percentages for 2027? [Observed] No. Amazon\'s November 5, 2026 US fee letter leaves headline category referral rates unchanged while raising FBA fulfillment fees by an average of $0.19 per unit on January 15, 2027 and keeping the 3.5% fuel and logistics surcharge in place.',
        'Why did Amazon fee headlines spike in April 2026 in MarketplaceBeta\'s archive? [Observed] April\'s 47 Amazon fee titles coincided with Amazon\'s April 2026 fuel and logistics surcharge rollout, but 70.21% of Spring cohort fee titles came from a single syndicated aggregator. Across the 10 direct-publisher domains in the matched cohort, Amazon fee coverage stayed nearly flat across Spring (14), Summer (14), and Fall (10).',
        'When do Amazon\'s next storage and low-inventory-level fee rules take effect? [Observed] Effective February 1, 2027, Amazon eliminates the storage utilization surcharge, combines aged inventory with monthly storage into a single age-based rate, and evaluates the low-inventory-level fee (<28 days of supply) across actual shipments in both the four weeks before and four weeks after the assessment date.',
        'Does MarketplaceBeta\'s 2026 archive confirm Forecast F5? [Forecast] The November 5, 2026 fee letter supplies strong confirming evidence for F5 (no headline referral increase, net cost raised via surcharge and restructure layering), but formal resolution stays open until F5\'s 2027-04-30 resolve-by date on our forecast scorecard.',
      ],
    },
  ],
  sources: [
    {
      label: 'Amazon Selling Partners: Update to US Referral and Fulfillment by Amazon fees for 2027 (Nov 5, 2026)',
      href: 'https://sellingpartners.aboutamazon.com/update-to-us-referral-and-fulfillment-by-amazon-fees-for-2027',
      context:
        'Primary announcement by Sunny Jain covering Jan 15, 2027 average +$0.19/unit FBA fulfillment increase (~0.8% of ASP), unchanged April 2026 fuel and logistics surcharge, and Feb 1, 2027 storage utilization removal, unified age-based storage, and 4-week before/after low-inventory-level assessment. Re-read 2026-12-19.',
    },
    {
      label: 'Sell on Amazon: Standard selling fees and US referral fee schedule',
      href: 'https://sell.amazon.com/pricing',
      context:
        'Primary US selling plan ($0.99/item Individual, $39.99/month Professional) and category referral fee schedule verifying no headline referral-rate increase. Re-read 2026-12-19.',
    },
    {
      label: 'Supply Chain Dive: Amazon to expand fuel and logistics surcharge to more services (Nov 17, 2026)',
      href: 'https://www.supplychaindive.com/news/amazon-to-expand-fuel-and-logistics-surcharge-to-more-services/874693/',
      context:
        'Secondary trade report (1 domain) documenting April 2026 3.5% FBA fuel surcharge rollout and Feb 1, 2027 expansion to US AWD and Multi-Channel Distribution transportation fees. Re-read 2026-12-19.',
    },
    {
      label: 'MarketplaceBeta: 2026 ecommerce archive year-in-review',
      href: '/intelligence/analysis/2026-ecommerce-archive-year-in-review',
      context: 'Companion full-year archive methodology and matched-domain baseline.',
    },
    {
      label: 'MarketplaceBeta: Amazon 2027 FBA fee changes, storage and low-inventory rules',
      href: '/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory',
      context: 'Detailed per-size-tier breakdown of the Jan 15 and Feb 1, 2027 FBA changes.',
    },
    {
      label: 'MarketplaceBeta: Amazon AWD capacity limits enforced Jan 7, 2027',
      href: '/intelligence/analysis/amazon-awd-capacity-limits-jan-7-2027',
      context: 'AWD capacity pool rules ahead of Jan 7, 2027 enforcement.',
    },
    {
      label: 'MarketplaceBeta: Amazon 2027 returns processing fee size tiers',
      href: '/intelligence/analysis/amazon-returns-processing-fee-2027-size-tiers',
      context: 'Standard vs oversize returns processing fee tier shifts on Jan 15 and Feb 1, 2027.',
    },
    {
      label: 'MarketplaceBeta: Amazon holiday peak fees 2026 + 3.5% surcharge',
      href: '/fees/amazon/holiday-peak-2026',
      context: 'Oct 15, 2026–Jan 14, 2027 peak FBA fulfillment schedule.',
    },
    {
      label: 'MarketplaceBeta: Amazon fees hub & Fee changelog',
      href: '/fees/amazon',
      context: 'Live Amazon category referral fee reference and dated changelog (/fees/changelog).',
    },
    {
      label: 'MarketplaceBeta: 12-forecast scorecard & Intelligence Dossier',
      href: '/intelligence/forecasts',
      context: 'Dated forecast ledger tracking F5 (resolve by 2027-04-30) and F11 (resolve by 2028-10-31); Dossier at /intelligence/dossier.',
    },
  ],
}
