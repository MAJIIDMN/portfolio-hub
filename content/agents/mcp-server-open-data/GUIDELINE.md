# MCP Server for Open Data

**Level:** ⭐⭐ · **Role:** AI Engineer · **Estimate:** 2–3 weeks

Build an open-source **Model Context Protocol (MCP) server** that gives AI assistants (Claude Desktop, Claude Code, Cursor and other MCP clients) access to real open data: **World Bank indicators**, **Eurostat**, **UN Data**, **data.gov**, weather (Open-Meteo), exchange rates, or your own Postgres database. Publish it so anyone can install it.

## Why it matters
- MCP is the fastest-adopted standard for agent tool integration; the skill shows up in many agentic AI job posts.
- A small project with **real impact**: other people can use it, so you get adoption signals (GitHub stars, PyPI downloads).
- It becomes the foundation for `data-analyst-agent`.

## Skills demonstrated
Tool design for LLMs (names, descriptions, schemas), API integration, caching and rate limiting, LLM-friendly error handling, packaging and publishing, tool testing.

## Scope
**MVP**
- An MCP server (official `mcp` Python SDK / FastMCP) with 4–8 tools, for example:
  - `search_indicators(keyword)`: find indicators/datasets
  - `get_indicator(id, country, year_range)`: fetch data as a compact table
  - `list_countries(region)`: country codes and metadata
  - `compare_countries(indicator, countries, year)`
- Resources (indicator metadata) and 1–2 prompt templates.
- Transports: stdio (local) + streamable HTTP (remote).
- Response caching, retries, and error messages that explain how to fix the input.
- Published to PyPI (runnable with `uvx`) plus install instructions for several clients.

**Stretch**
- Auth (OAuth) for remote mode; deploy to Cloud Run/Fly.io.
- Tool eval: 30–50 natural-language tasks ("compare GDP per capita growth of Poland and Portugal 2015–2024") and measure how often an agent completes them using the server.
- Compare two tool designs (granular vs coarse) and their effect on success rate.
- List the server in public MCP registries.

## Architecture
```
MCP client (Claude / Cursor / your agent)
        │ stdio / streamable HTTP
        ▼
  MCP server ── tools / resources / prompts
        │
   cache (SQLite/Redis) ──► World Bank / Eurostat / other open-data APIs
```

## Tech stack
Python `mcp` SDK (FastMCP), `httpx`, `pydantic`, `diskcache`/Redis, `pytest` + MCP Inspector for debugging, `uv` for packaging.

## Data
- **World Bank Indicators API** (no key required), **Eurostat API**, **UN Data**, **Open-Meteo**, **data.gov** catalogs. Read each source's terms of use.
- Alternative: a Kaggle dataset loaded into Postgres.

## Milestones
1. **Week 1:** Learn the MCP spec; first 2 tools tested in MCP Inspector and Claude Desktop.
2. **Week 2:** Complete the tools, caching, error handling, tests; documentation.
3. **Week 3:** Publish to PyPI, remote transport, tool eval, demo video.

## Evaluation
| Metric | Notes |
|---|---|
| Task success rate | % of NL tasks an agent answers correctly using the server |
| Average tool calls per task | Tool design efficiency |
| Error rate & latency per tool | Reliability |
| Output size in tokens per tool | Context-window friendliness |

## Common pitfalls
- Tools that return huge raw JSON and burn the context window; summarize and paginate.
- Ambiguous tool descriptions that make the LLM pick the wrong tool.
- Committing API keys.
- Not handling upstream rate limits.

## Open-source angle
- This is an open-source project by nature: MIT/Apache-2.0, `uvx` install, registry listings, a clear contribution guide for adding new data sources.
- Add a "new provider" template so contributors can add a source in under an hour.
- Contribute fixes or docs back to the MCP SDK or to the upstream open-data client libraries you rely on.

## How to present it
- **CV:** "Built and released an open-source MCP server for World Bank/Eurostat data (N tools), used in Claude/Cursor; agent success rate X% on 40 analytical tasks, N downloads."
- **Interview:** tool design principles for LLMs, tool vs resource vs prompt, security (prompt injection via data).

## References
- Official Model Context Protocol specification and docs (modelcontextprotocol.io)
- `modelcontextprotocol/python-sdk`, MCP Inspector
- Anthropic: "Writing effective tools for agents"
