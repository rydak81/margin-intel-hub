-- MarketplaceBeta Research, December 16, 2026. Synthetic cases only.
-- Run in SQLite. Each hourly batch arrives before review starts.
-- One reviewer can resolve two equal-effort cases per hour. Empty capacity expires.
WITH RECURSIVE batches(scenario,hour,submitted,held,capacity) AS (
  VALUES ('steady',1,10,2,2),('steady',2,10,2,2),
         ('steady',3,10,2,2),('steady',4,10,2,2),
         ('late',1,10,0,2),('late',2,10,0,2),
         ('late',3,10,0,2),('late',4,10,8,2)
), queue(scenario,hour,submitted,held,capacity,carry_in) AS (
  SELECT scenario,hour,submitted,held,capacity,0 FROM batches WHERE hour=1
  UNION ALL
  SELECT b.scenario,b.hour,b.submitted,b.held,b.capacity,
         max(0,q.carry_in+q.held-q.capacity)
  FROM queue q JOIN batches b ON b.scenario=q.scenario AND b.hour=q.hour+1
)
SELECT scenario,hour,submitted,submitted-held AS routed_without_review,
       held,carry_in,min(carry_in+held,capacity) AS reviewed,
       max(0,carry_in+held-capacity) AS pending_at_hour_end
FROM queue ORDER BY scenario,hour;
