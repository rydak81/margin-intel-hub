-- MarketplaceBeta Research, December 15, 2026. Synthetic SQLite worksheet.
-- Four child SKUs, each requiring all five specified views for this pilot.
WITH skus(sku) AS (VALUES ('A'),('B'),('C'),('D')),
views(slot) AS (VALUES ('front'),('back'),('ports'),('label'),('contents')),
plans(plan) AS (VALUES ('Concentrated'),('Spread')),
manifest AS (SELECT plan,sku,slot FROM plans CROSS JOIN skus CROSS JOIN views),
reviews AS (
  SELECT plan,sku,slot,
    CASE WHEN plan='Concentrated' AND sku='A' AND slot<>'front' THEN 'reject'
         WHEN plan='Spread' AND slot='contents' THEN 'reject'
         ELSE 'pass' END AS verdict
  FROM manifest
), galleries AS (
  SELECT m.plan,m.sku,count(*) AS required_views,
    count(CASE WHEN r.verdict='pass' THEN 1 END) AS accepted_views,
    count(CASE WHEN r.verdict='reject' THEN 1 END) AS rejected_views,
    count(CASE WHEN r.verdict IS NULL THEN 1 END) AS unreviewed_views
  FROM manifest m LEFT JOIN reviews r USING(plan,sku,slot)
  GROUP BY m.plan,m.sku
)
SELECT plan,sum(accepted_views) AS accepted,sum(required_views) AS required,
       sum(rejected_views) AS rejected,sum(unreviewed_views) AS unreviewed,
       sum(CASE WHEN accepted_views=required_views THEN 1 ELSE 0 END) AS ready_galleries,
       count(*) AS planned_galleries
FROM galleries GROUP BY plan ORDER BY plan;
