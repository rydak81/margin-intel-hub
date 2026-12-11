-- MarketplaceBeta Research, December 11, 2026. Synthetic replay for SQLite 3.
-- Run against an empty database. No product data or network calls required.
-- Target: blue child, revision 2, job B. All three jobs have already started.
-- A is blue revision 1. C is a different child (green) of the same parent.
-- Each job returns once. Letters in the output run from earliest to latest.
WITH cases(scenario, a_result, b_result, c_result) AS (
  VALUES ('current fails', 'pass', 'fail', 'pass'),
         ('current passes', 'fail', 'pass', 'fail')
), jobs(id) AS (VALUES ('A'), ('B'), ('C')),
orders(arrival) AS (
  SELECT x.id || y.id || z.id FROM jobs x CROSS JOIN jobs y CROSS JOIN jobs z
  WHERE x.id <> y.id AND x.id <> z.id AND y.id <> z.id
), replay AS (
  SELECT scenario, arrival, b_result AS expected,
         CASE substr(arrival, 3, 1)
           WHEN 'A' THEN a_result WHEN 'B' THEN b_result ELSE c_result
         END AS last_in_family,
         CASE WHEN instr(arrival, 'A') > instr(arrival, 'B')
              THEN a_result ELSE b_result END AS last_for_blue,
         b_result AS matched_job
  FROM cases CROSS JOIN orders
)
SELECT *, last_in_family <> expected AS family_error,
       last_for_blue <> expected AS child_error,
       matched_job <> expected AS matched_error
FROM replay ORDER BY scenario, arrival;
