-- MarketplaceBeta Research, November 30, 2026. Fictional catalog matching exercise.
-- Run in SQLite. Each intake item has one independently verified exact variant.
WITH cases(item, truth, first_pick, second_option) AS (
  VALUES ('drill body', 'D-bare', 'D-kit', 'D-kit-large'),
         ('drill kit', 'D-kit', 'D-kit', 'D-bare'),
         ('metric socket', 'S-mm', 'S-inch', 'S-mm'),
         ('charger', 'C-UK', 'C-US', 'C-EU'),
         ('battery pack', 'B-pair', 'B-pair', 'B-single'),
         ('driver bit', 'T-long', 'T-long', 'T-short'),
         ('adapter', 'A-left', 'A-left', 'A-right'),
         ('clamp', 'K-wide', 'K-wide', 'K-small')
), scored AS (
 SELECT *, truth IN (first_pick, second_option) AS offered,
        truth = first_pick AS selected_correctly FROM cases
)
SELECT COUNT(*) AS verified_items, SUM(offered) AS truth_offered,
       SUM(selected_correctly) AS exact_matches,
       SUM(1-offered) AS shortlist_misses,
       SUM(offered-selected_correctly) AS selection_misses,
       ROUND(100.0*SUM(selected_correctly)/NULLIF(SUM(offered),0),1) AS conditional_pct,
       ROUND(100.0*AVG(selected_correctly),1) AS end_to_end_pct,
       ROUND(100.0*AVG(offered),1) AS best_possible_with_fixed_options_pct
FROM scored;
