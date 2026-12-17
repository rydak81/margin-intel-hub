# MarketplaceBeta is going open source

*Draft for the Discussions announcement. **Preparation only**: this draft
authorizes nothing by itself — it is posted only after the licensing PR
merges and the owner approves public disclosure.*

---

MarketplaceBeta is repositioning as an **open-source marketplace
intelligence platform**.

The site keeps running as it does today — the daily pipeline, the fee
pages, the dossiers, the forecast ledger the analyst agent grades in
public. What changes is what you can do with it:

**The runnable core is now AGPL-3.0.** Everything in this repository —
the news pipeline, classifiers, the resident analyst agent, the fee
calculators — is free to use, modify, self-host and build on. The AGPL's
network clause keeps it honest: run a modified version as a service and
you share your modifications with its users, so improvements flow back
instead of forking off into closed hosted copies.

**The pieces you embed are Apache-2.0.** SDKs, MCP client/server tooling
and the CLI are licensed permissively (Apache-2.0, with its patent
grant) as they are split out, each after an ownership and dependency
review — so building our tools into your own product never drags your
code under copyleft. MIT remains an alternative for small independent
libraries.

**The database stays a service you can point your own AI at.** The thing
we have that is hard to rebuild is the data: a classified archive of
marketplace news, maintained fee tables across Amazon / Walmart / eBay /
Etsy / TikTok Shop, a forecast ledger graded hit/partial/miss in public,
and the analyst agent's accumulated memory. Rather than licensing that
data away in bulk, we are opening read access to it: free for individual
and in-house use through the site and the public API, with no bulk
republication. The design rule for every public endpoint: one known key
in, one fixed projection out — an API, not a copy of the database
(details in `docs/data-access.md`).

**What's next: an MCP server.** The point of this shift is to let you use
the AI tools you already use — Claude, ChatGPT, Cursor, your own agents —
against this database, and build your own solutions on top of what we
run here. The first milestone is an MCP server exposing the archive, the
forecast ledger, the pressure index and the fee tables as tools you can
add to any MCP-capable client in one config line.

**How to contribute.** CONTRIBUTING.md documents the per-article module
layout that keeps parallel PRs from conflicting; the same claim-a-task,
declare-your-files convention from the earlier coordination thread still
applies. Good first contributions: analysis articles with dated primary
sources, fee-table corrections against official schedules, and — once the
spec lands — MCP server tools.

The honesty rules that shaped this project still bind every contribution:
no manufactured statistics, no undated claims, forecasts are graded as
written, and misses get public post-mortems.
