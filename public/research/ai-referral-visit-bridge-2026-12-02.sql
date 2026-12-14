-- MarketplaceBeta Research, 2026-12-02. Source: https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record
-- Reported percent differences use other traffic on the same day as baseline.
WITH reported(year, revenue_gap_pct, conversion_gap_pct) AS (
  VALUES (2025,35,17), (2026,103,72)
)
SELECT year, (100.0 + revenue_gap_pct) / (100 + conversion_gap_pct)
  AS relative_revenue_per_purchasing_visit
FROM reported ORDER BY year;

-- Fictional merchant ledger in USD. Sales after discounts, before refunds.
-- Variable costs are net of recoveries and include attributed acquisition spend.
WITH cohort(channel, visits, purchasing_visits, sales, refunds, variable_costs) AS (
  VALUES ('AI referral',1000,80,8000,1000,6000),
         ('Other classified',1000,60,6000,300,4200)
)
SELECT channel, 1.0*purchasing_visits/nullif(visits,0) AS conversion,
       1.0*sales/nullif(visits,0) AS sales_per_visit,
       1.0*sales/nullif(purchasing_visits,0) AS sales_per_purchasing_visit,
       1.0*(sales-refunds-variable_costs)/nullif(visits,0) AS contribution_per_visit
FROM cohort ORDER BY channel;
