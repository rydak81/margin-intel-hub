-- MarketplaceBeta Research, December 10, 2026. Synthetic preflight worksheet.
-- Run: sqlite3 :memory: < ordering-visit-audit-2026-12-10.sql
-- Replace the fixture with mutually exclusive ordering-visit counts for each
-- planned arm during the same historical period. Count each visit once.
-- unknown includes every visit whose referral origin cannot be classified.
-- Known classifications are assumed correct. Keep unassigned visits separate.
WITH counts(arm, known_ai, known_other, unknown) AS (
  VALUES ('A', 3, 388, 9), ('B', 0, 152, 8)
), totals AS (
  SELECT *, known_ai + known_other + unknown AS ordering_visits FROM counts
)
SELECT arm, ordering_visits, known_ai, unknown,
       round(100.0 * known_ai / nullif(ordering_visits, 0), 2) AS lower_pct,
       round(100.0 * (known_ai + unknown) / nullif(ordering_visits, 0), 2) AS upper_pct
FROM totals ORDER BY arm;
