-- MarketplaceBeta Research, December 4, 2026. Hypothetical serial tasks.
-- Units: seconds per completed job. Stages are disjoint wall-clock spans.
-- Edit the stage durations, candidate output-rate multiplier, and target.
WITH inputs(job, retrieval_s, prompt_s, decode_s, review_s) AS (
 VALUES ('Catalog lookup', 18.0, 18.0, 12.0, 12.0),
        ('Long description', 6.0, 6.0, 36.0, 12.0),
        ('Human-reviewed draft', 6.0, 6.0, 6.0, 42.0)
), settings(rate_multiplier, target_saving) AS (VALUES (2.0, 0.20)),
budget AS (
 SELECT *, retrieval_s+prompt_s+decode_s+review_s AS baseline_s
 FROM inputs CROSS JOIN settings WHERE rate_multiplier>1 AND target_saving BETWEEN 0 AND 1
)
SELECT job, baseline_s,
       baseline_s-decode_s+decode_s/rate_multiplier AS candidate_s,
       round(100*decode_s*(1-1/rate_multiplier)/baseline_s,1) AS pct_time_saved,
       round(100*target_saving/(1-1/rate_multiplier),1) AS required_decode_share_pct
FROM budget WHERE baseline_s>0 ORDER BY job;
