-- MarketplaceBeta Research, December 9, 2026. Original synthetic example.
-- Run with SQLite 3: sqlite3 :memory: < hidden-detail-test-2026-12-09.sql
-- The grid is a close-up of an item. A paper tag covers the central rectangle.
-- A and B are two possible underlying variants, photographed from the same angle.
-- Light = plain casing, dark = part of a dark marking, paper = opaque tag.
-- Inputs use no product imagery or model outputs. All coordinates are inclusive.
WITH RECURSIVE
x_axis(x) AS (VALUES(1) UNION ALL SELECT x+1 FROM x_axis WHERE x<8),
y_axis(y) AS (VALUES(1) UNION ALL SELECT y+1 FROM y_axis WHERE y<6),
variants AS (
  SELECT x, y, 'light' AS variant_a,
         CASE WHEN x BETWEEN 4 AND 5 AND y BETWEEN 3 AND 4
              THEN 'dark' ELSE 'light' END AS variant_b,
         x BETWEEN 3 AND 6 AND y BETWEEN 2 AND 5 AS covered
  FROM x_axis CROSS JOIN y_axis
),
photo AS (
  SELECT *,
         CASE WHEN covered THEN 'paper' ELSE variant_a END AS photo_a,
         CASE WHEN covered THEN 'paper' ELSE variant_b END AS photo_b
  FROM variants
)
SELECT COUNT(*) AS image_cells,
       SUM(covered) AS newly_exposed_after_tag_removal,
       SUM(photo_a <> photo_b) AS differences_in_original_photos,
       SUM(variant_a <> variant_b) AS differences_after_tag_removal
FROM photo;
