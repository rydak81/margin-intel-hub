# The MarketplaceBeta MCP server

Point the AI tools you already use at the MarketplaceBeta database. The
site serves a remote Model Context Protocol endpoint:

```
https://marketplacebeta.com/api/mcp
```

Streamable HTTP, stateless, read-only, no key required. The access rules
are the ones in [data-access.md](data-access.md): known keys in, fixed
projections out, hard caps, no bulk export.

## Connect it

- **Claude (claude.ai / desktop)**: Settings → Connectors → Add custom
  connector → paste the URL.
- **Claude Code**: `claude mcp add --transport http marketplacebeta https://marketplacebeta.com/api/mcp`
- **Cursor / other MCP clients**: add an entry with `"url": "https://marketplacebeta.com/api/mcp"`.

## Tools

| Tool | What it returns |
| --- | --- |
| `list_marketplaces` | The marketplaces we maintain fee schedules for, with last-verified dates |
| `get_fee_schedule` | One marketplace's fee table: per-category referral/commission rates, tiered schedules, minimum fees |
| `estimate_fees` | Full fee breakdown for a sale — referral fee honoring tiers, per-order and payment fees, net proceeds, profit, margin, break-even. Same engine as the site calculator |
| `get_forecast_ledger` | The public forecast ledger: pre-registered forecasts graded hit/partial/miss/unresolvable, with the analyst agent's latest indicator read on each open one |
| `get_pressure_index` | The Marketplace Pressure Index: platforms and topics running hot versus their trailing baseline |
| `get_analysis_index` | The original-analysis catalog: slug, headline, date, and the operator decision each piece is about |
| `get_analysis_article` | One analysis article by slug: body (capped), takeaway, dated primary sources |
| `get_analyst_log` | The resident analyst agent's latest run: assessment and watchlist |
| `search_news` | Title search over the classified news archive — at most 10 matches, fixed fields, no pagination |

## Design notes

- The transport lives at `app/api/[transport]/route.ts` (mcp-handler,
  streamable HTTP only); every tool wraps a function in
  `lib/mcp-tools.ts`, where projections and caps are enforced and tested
  (`lib/mcp-tools.test.ts`). Nothing writes.
- Forecast probabilities are internal-only everywhere in this codebase;
  no tool can return one.
- `search_news` escapes ILIKE wildcards, caps at 10 rows, and has no
  pagination — by design it cannot walk the archive out.
- Per NOTICE, MCP tooling is slated for the Apache-2.0 tier as it is
  split into an independently usable package; while it lives inside the
  runnable core it ships under the core's AGPL-3.0.

## Local smoke test

```bash
curl -s -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```
