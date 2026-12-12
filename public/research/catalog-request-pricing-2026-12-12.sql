-- MarketplaceBeta Research, December 12, 2026. Hypothetical catalog jobs.
-- Source: https://developers.openai.com/api/docs/models/gpt-6.3-astra
-- USD per million tokens. Only uncached Standard text input and billed output.
-- Run in SQLite. Replace the four rows with complete usage records to reuse.
WITH requests(batch, request_no, input_tokens, billed_output) AS (
  VALUES ('Even split', 1, 270000, 5000), ('Even split', 2, 270000, 5000),
         ('Uneven split', 1, 240000, 5000), ('Uneven split', 2, 300000, 5000),
         ('Boundary only', 1, 272000, 5000), ('Boundary only', 2, 272001, 5000)
), usage AS (
  SELECT *, avg(input_tokens) OVER (PARTITION BY batch) AS mean_input
  FROM requests
), prices AS (
  SELECT *,
    input_tokens * CASE WHEN input_tokens > 272000 THEN 16 ELSE 8 END
      + billed_output * CASE WHEN input_tokens > 272000 THEN 60 ELSE 40 END AS actual_micro_usd,
    input_tokens * CASE WHEN mean_input > 272000 THEN 16 ELSE 8 END
      + billed_output * CASE WHEN mean_input > 272000 THEN 60 ELSE 40 END AS budget_micro_usd
  FROM usage
)
SELECT batch, request_no, input_tokens, billed_output, actual_micro_usd / 1000000.0 AS request_usd,
  CASE WHEN batch <> 'Boundary only' THEN sum(actual_micro_usd) OVER (PARTITION BY batch) / 1000000.0 END AS batch_usd,
  CASE WHEN batch <> 'Boundary only' THEN sum(budget_micro_usd) OVER (PARTITION BY batch) / 1000000.0 END AS average_size_budget_usd
FROM prices ORDER BY batch, request_no;
