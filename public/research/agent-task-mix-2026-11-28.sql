-- OS-Omni v1, Table 1 and section 4.2. https://arxiv.org/html/2611.34232v1
-- Reweight a fixed experiment. The six single-platform groups retain equal
-- weight within their pool. Change the last scenario to explore another mix.
WITH results(agent, single_pass, single_n, cross_pass, cross_n) AS (
  VALUES ('GPT-6 Astra',194,288,7,12), ('Claude Opus 5.5',190,288,10,12)
), mixes(label, cross_weight) AS (
  VALUES ('Equal task',12.0/300), ('Tie',1.0/19),
         ('Equal group',1.0/7), ('Illustrative one in ten',0.10)
)
SELECT label,agent,round(100*cross_weight,3) AS cross_weight_pct,
       round(100*((1-cross_weight)*single_pass/single_n+
                  cross_weight*cross_pass/cross_n),3) AS weighted_success_pct
FROM mixes CROSS JOIN results ORDER BY cross_weight, agent;
