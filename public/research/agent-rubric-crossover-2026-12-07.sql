-- MarketplaceBeta Research, December 7, 2026. Original fictional QA fixture.
-- Run in SQLite. Each case has ten binary checks and both saved outputs.
-- Substitute paired reviewed results; keep the same case definitions and checks.
WITH cases(case_id, original_checks, revised_checks, required) AS (
  VALUES ('A',9,10,10), ('B',9,10,10), ('C',9,8,10),
         ('D',10,10,10), ('E',10,8,10), ('F',8,8,10)
), outputs AS (
  SELECT case_id, 'original' AS version, original_checks AS passed, required FROM cases
  UNION ALL
  SELECT case_id, 'revised', revised_checks, required FROM cases
), rules(rule, cutoff) AS (VALUES ('90 percent',90), ('all checks',100))
SELECT version, rule, count(*) AS assigned,
       count(passed) AS scored,
       sum(CASE WHEN passed * 100 >= required * cutoff THEN 1 ELSE 0 END) AS accepted,
       count(*) - count(passed) AS missing_review
FROM outputs CROSS JOIN rules
GROUP BY version, rule ORDER BY version, cutoff;
