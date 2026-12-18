-- Public-safe aggregate reproduction query for the Dec. 18, 2026 article.
-- Returns counts and shares only; it does not expose article text or private rows.
with raw as (
  select
    id,
    title,
    summary,
    ai_summary,
    source_url,
    published_at,
    relevant,
    relevance_score,
    lower(regexp_replace(split_part(split_part(source_url, '//', 2), '/', 1), '^www\.', '')) as domain,
    row_number() over (partition by source_url order by published_at, id) as url_rank
  from public.articles
  where published_at >= '2026-01-01T00:00:00Z'
    and published_at < '2026-12-18T10:00:00Z'
),
eligible as (
  select
    *,
    case
      when published_at >= '2026-03-01' and published_at < '2026-06-01' then 'spring'
      when published_at >= '2026-06-01' and published_at < '2026-09-01' then 'summer'
      when published_at >= '2026-09-01' and published_at < '2026-12-01' then 'fall'
    end as period,
    title ~* '\m(ai|artificial intelligence)\M' as ai_title_hit,
    title ~* '\m(agentic|ai agents?|shopping agents?|agent commerce)\M' as agentic_title_hit
  from raw
  where relevant is true
    and relevance_score >= 40
    and url_rank = 1
    and domain <> 'marketplacepulse.com'
    and not (
      lower(title) ~ '\m(coupon|promo|discount) code\M|\mhoroscope\M'
      or lower(title) ~ '\m(prime video|romantic drama|movie trailer|tv series|celebrity|satellite production|project kuiper|amazon leo)\M'
      or lower(title) ~ '\m(kids tablets?|alexa tablets?|amazon in the community|affordable housing|physical ai (machines|toolchain))\M'
      or lower(title) ~ '\m(best deals to shop|holiday kids gift book)\M'
      or lower(title) ~ '\m(amazon data cent(er|re)s?|data cent(er|re)s? communities|inside the aws lab|tablets designed just for kids|ring (introduces|ends|announces))\M'
      or lower(concat_ws(' ', summary, ai_summary)) ~ '\m(no substantive content|zero direct operational impact|not (relevant to|for) (marketplace|e-?commerce) (sellers|operators)|no direct (seller|operational) relevance)\M'
      or lower(concat_ws(' ', summary, ai_summary)) ~ '\m(no seller[- ]facing policy, fee, or operational changes|no seller policy, fee, or operational changes)\M'
    )
),
domain_period as (
  select
    period,
    domain,
    count(*) as eligible_titles,
    count(*) filter (where agentic_title_hit) as agentic_titles
  from eligible
  where period is not null
  group by period, domain
),
matched_domains as (
  select domain
  from domain_period
  group by domain
  having count(*) = 3 and min(eligible_titles) >= 5
)
select
  period,
  sum(eligible_titles) as eligible_titles,
  sum(agentic_titles) as agentic_titles,
  round(100.0 * sum(agentic_titles) / sum(eligible_titles), 2) as raw_share_pct,
  round(avg(100.0 * agentic_titles / eligible_titles), 2) as equal_weighted_domain_share_pct,
  count(*) as matched_domains
from domain_period
join matched_domains using (domain)
group by period
order by case period when 'spring' then 1 when 'summer' then 2 else 3 end;
