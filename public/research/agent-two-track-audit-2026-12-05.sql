-- MarketplaceBeta Research, December 5, 2026. Run with SQLite 3.
-- Source: https://arxiv.org/html/2612.04464v1 (Table 3, first two rows).
-- Each model has one run in each of the same 56 simulated workdays.
-- Published one-decimal percentages; count only integers matching the rounding.
WITH RECURSIVE integers(n) AS (
  VALUES (0) UNION ALL SELECT n + 1 FROM integers WHERE n < 56
), published(model, days, both_pct, assist_pct, coord_pct) AS (
  VALUES ('Claude Fable 5.2, high', 56, 69.6, 73.2, 96.4),
         ('Gemini 4 Carbon, medium', 56, 55.4, 67.9, 76.8)
)
SELECT model, b.n AS both_passed, a.n - b.n AS assistance_only,
       c.n - b.n AS coordination_only, days - a.n - c.n + b.n AS neither_passed
FROM published
JOIN integers b ON round(100.0 * b.n / days, 1) = both_pct
JOIN integers a ON round(100.0 * a.n / days, 1) = assist_pct
JOIN integers c ON round(100.0 * c.n / days, 1) = coord_pct
WHERE b.n <= min(a.n, c.n) AND days >= a.n + c.n - b.n
ORDER BY model;

-- Hypothetical pilot. One row per attempt; 1 = verified pass, 0 = observed
-- failure, NULL = unavailable receipt. Use a common verification deadline.
WITH attempts(attempt_id, catalog_ok, handoff_ok) AS (
  VALUES ('A', 1, 1), ('B', 1, 0), ('C', 0, 1), ('D', 0, 0), ('E', 1, NULL)
), scored AS (
  SELECT attempt_id, CASE
    WHEN catalog_ok IS NULL OR handoff_ok IS NULL THEN 'missing evidence'
    WHEN catalog_ok = 1 AND handoff_ok = 1 THEN 'both passed'
    WHEN catalog_ok = 1 THEN 'catalog only'
    WHEN handoff_ok = 1 THEN 'handoff only'
    ELSE 'neither passed'
  END AS outcome
  FROM attempts
)
SELECT outcome, count(*) AS attempts, (SELECT count(*) FROM scored) AS all_attempts
FROM scored GROUP BY outcome ORDER BY outcome;
