-- Product photo crop audit | MarketplaceBeta Research | 2026-12-01
-- Run in SQLite. Query 1 derives possible transitions from Table 8:
-- https://arxiv.org/html/2611.40240v1 (Clipstral, 191 items).
-- One correct/incorrect outcome per item in each condition.
WITH RECURSIVE
  integers(i) AS (VALUES(0) UNION ALL SELECT i + 1 FROM integers WHERE i < 191),
  counts AS (
    SELECT f.i AS full_correct, c.i AS crop_correct
    FROM integers f CROSS JOIN integers c
    WHERE round(100.0 * f.i / 191, 1) = 40.3
      AND round(100.0 * c.i / 191, 1) = 67.5
  )
SELECT i AS both_correct, crop_correct - i AS crop_only,
       full_correct - i AS full_only, 191 - full_correct - crop_correct + i AS both_wrong
FROM counts CROSS JOIN integers
WHERE i BETWEEN max(0, full_correct + crop_correct - 191) AND min(full_correct, crop_correct)
ORDER BY both_correct DESC;

-- Query 2: fictional rows. Replace VALUES locally with one row per item/claim.
-- Score each view against the same independently established reference answer.
-- Use 'deferred' for no decision, 'missing' for no view, and 'unresolved'
-- for a claim without an established reference. Keep the entire intake batch.
WITH ledger(item, claim, reference_state, full_result, crop_result) AS (
  VALUES ('camera-A', 'lens model', 'known', 'wrong', 'correct'),
         ('camera-A', 'charger included', 'known', 'correct', 'wrong'),
         ('camera-B', 'lens model', 'known', 'correct', 'correct'),
         ('camera-C', 'lens model', 'known', 'deferred', 'missing'),
         ('camera-D', 'charger included', 'unresolved', 'unscored', 'unscored')
)
SELECT reference_state, full_result, crop_result, count(*) AS item_claims
FROM ledger
GROUP BY reference_state, full_result, crop_result
ORDER BY reference_state, full_result, crop_result;
