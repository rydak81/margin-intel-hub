-- MarketplaceBeta Research, November 29, 2026. SQLite, synthetic paid orders.
-- Save and run with sqlite3 :memory: < checkout-actor-bounds-2026-11-29.sql
-- One row per eligible order. Actor classifications are assumed correct.
-- Restrict the real cohort by store, settled status, time window and currency first.
WITH orders(order_id, ai_referred, actor) AS (
  VALUES ('A',1,'human'), ('B',1,'agent'), ('C',0,'agent'),
         ('D',1,'unknown'), ('E',0,'unknown'), ('F',0,'unknown'),
         ('G',0,'human'), ('H',0,'human')
), counts AS (
  SELECT COUNT(*) AS orders,
         SUM(ai_referred) AS referred,
         SUM(CASE WHEN actor = 'agent' THEN 1 ELSE 0 END) AS agent,
         SUM(CASE WHEN actor = 'human' THEN 1 ELSE 0 END) AS human,
         SUM(CASE WHEN actor = 'unknown' THEN 1 ELSE 0 END) AS unresolved,
         SUM(CASE WHEN actor = 'agent' AND ai_referred = 1 THEN 1 ELSE 0 END) AS overlap
  FROM orders
)
SELECT orders, referred, agent, human, unresolved, overlap,
       referred + agent - overlap AS known_referred_or_agent,
       100.0 * agent / NULLIF(orders, 0) AS lower_pct,
       100.0 * (agent + unresolved) / NULLIF(orders, 0) AS upper_pct
FROM counts;
