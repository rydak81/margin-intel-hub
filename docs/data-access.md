# Code license vs. data access

MarketplaceBeta is open source; the database it runs on is a service.
This page states the split once so no other page has to restate it.

## The code: AGPL-3.0 core, Apache-2.0 tooling

The independently runnable core — everything in this repository: the
site, the news pipeline, the classifiers, the analyst agent, the fee
calculators, the tests — is licensed under the GNU Affero General Public
License v3.0 (see LICENSE). Use it, modify it, self-host it against your
own database; if you run a modified version as a network service, AGPL
§13 requires you to offer its users your modified source. That is the
point: improvements to the platform flow back, and nobody takes the core
closed as a competing hosted service.

Independently usable pieces — SDKs, MCP client/server tooling, the CLI —
are licensed under Apache-2.0 as they are split out of or added beside
the core, so the things people embed in their own products carry a
permissive license with an explicit patent grant. Each piece gets an
ownership and dependency review before the Apache-2.0 license is applied
to it. MIT remains an alternative for small independent libraries.

## The data: served, not copied

The MarketplaceBeta database — the classified article archive, the fee
tables, the graded forecast ledger, the Marketplace Pressure Index
readings and the analyst's memory — is not in this repository and is not
covered by the code license. It is served through marketplacebeta.com and
its public API under these terms:

- **Read access is free** for individual and in-house use: query it, cite
  it, build private tools and agents on it.
- **No bulk republication.** Do not scrape, mirror or republish the
  database in bulk, and do not resell access to it. We may suspend access
  that does.
- **Cite what you quote.** Published numbers carry their dates and
  sources; keep them attached.

## How the API stays an API

The rule that keeps the public endpoints open (borrowed from our
companion project, where it has held up): every public read takes **one
key** — a known identifier such as a marketplace, category or forecast id
— and returns a **fixed projection**. No free-text predicates, no
caller-settable limits, no enumeration. Someone who does not already know
what they are asking about gets nothing. That is the line between an API
and a copy of the database, and endpoints added to this repository should
stay on the right side of it.

## Where this is going

The goal of the open-source repositioning is to let people point the AI
tools they already use — Claude, ChatGPT, Cursor, their own agents — at
this database and build their own solutions on top of it. The first
access path exists: a remote MCP server at
`https://marketplacebeta.com/api/mcp` exposing the archive, the forecast
ledger, the pressure index and the fee tables as tools (see
[mcp.md](mcp.md)). Contributions are welcome; see CONTRIBUTING.md.
