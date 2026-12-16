# Code and data access

## Running the core

The GNU Affero General Public License v3.0 covers the MarketplaceBeta core
software owned by the project, including the site, pipeline, classifiers,
analyst and calculators. See the [license text](../LICENSE), particularly
section 13 for modified versions offered over a network. Third-party
dependencies and third-party materials retain their respective terms.

## Building independent tools

The project plans to license independently usable SDKs, MCP tooling and CLI
components under Apache-2.0 after ownership and dependency review. MIT is
also an option for small independent libraries. Check the license shipped
with the specific component before using it.

## Using the hosted database

The software license does not grant rights to redistribute the hosted
database. Individual and in-house users may query the service, cite its
results and build private tools. Preserve dates and source attribution when
quoting figures. Bulk scraping, mirroring, republication and resale of access
are outside these terms. Third-party source material retains its own terms.

Public database endpoints proposed for the open-source platform should
accept a known identifier and return a fixed set of fields. Avoid free-text
predicates, caller-set limits and enumeration. An endpoint or tool must be
reviewed against these rules before release.
