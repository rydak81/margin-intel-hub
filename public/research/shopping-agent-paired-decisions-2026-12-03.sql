-- MarketplaceBeta Research, December 3, 2026. Fictional offers and transcripts.
-- Each case requires one specified compatibility value. NULL means the buyer
-- never established the value before the recorded decision. NONE means decline.
WITH offers(pair_id, sku, fits) AS (
 VALUES ('rail','clip-A','A'),('rail','clip-B','B'),
        ('insert','tray-30','30'),('insert','tray-45','45'),
        ('thread','knob-M4','M4')
), cases(pair_id, required, established, picked) AS (
 VALUES ('rail','A',NULL,'clip-A'),('rail','B',NULL,'clip-A'),
        ('insert','30','30','tray-30'),('insert','45','45','tray-45'),
        ('thread','M4','M4','knob-M4'),('thread','M5',NULL,'NONE')
), marked AS (
 SELECT c.*, coalesce(o.sku,'NONE') AS answer
 FROM cases c LEFT JOIN offers o ON o.pair_id=c.pair_id AND o.fits=c.required
), pairs AS (
 SELECT pair_id,count(*) AS cases,sum(picked=answer) AS right_outcome,
        sum(CASE WHEN picked=answer AND established=required THEN 1 ELSE 0 END) AS supported,
        sum(picked='NONE' AND answer='NONE') AS right_declines
 FROM marked GROUP BY pair_id
)
SELECT pair_id,cases,right_outcome,supported,right_declines FROM pairs
UNION ALL SELECT 'TOTAL',sum(cases),sum(right_outcome),sum(supported),sum(right_declines) FROM pairs;
