-- MarketplaceBeta Research, 2026-12-14. Fictional cases; no model calls.
-- Run in SQLite. One reviewed fixture per child and field, one saved verdict
-- per version. 1 = correct, 0 = incorrect; all six have known answers.
WITH cases(field, old_ok, fresh_ok, reuse_old) AS (
  VALUES ('pack quantity',1,0,1), ('connector type',0,1,0),
         ('finish',1,1,1), ('mount spacing',1,1,1),
         ('included cable',1,1,1), ('size',1,1,0)
), runs(mode, field, ok, executed_new) AS (
  SELECT 'Saved baseline',field,old_ok,0 FROM cases
  UNION ALL SELECT 'Mixed replay',field,CASE WHEN reuse_old=1 THEN old_ok ELSE fresh_ok END,1-reuse_old FROM cases
  UNION ALL SELECT 'Fresh replay',field,fresh_ok,1 FROM cases
)
SELECT mode,count(*) AS cases_scored,sum(ok) AS correct,sum(executed_new) AS new_calls,
       sum(CASE WHEN old_ok=1 AND ok=0 THEN 1 ELSE 0 END) AS newly_wrong,
       sum(CASE WHEN old_ok=0 AND ok=1 THEN 1 ELSE 0 END) AS newly_correct
FROM runs JOIN cases USING(field) GROUP BY mode ORDER BY new_calls;
