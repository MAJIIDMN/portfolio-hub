# Data Analyst Agent

**Level:** ⭐⭐ · **Role:** AI Engineer / Data Scientist · **Estimate:** 3–4 weeks

An agent that takes a business question in natural language ("which products dropped the most in Q3, and in which region?"), writes SQL/Python, **runs it in a sandbox**, fixes its own errors, builds a chart and writes up the insight. It bridges Data Science and AI Engineering.

## Why it matters
- "Chat with your data" is the most popular enterprise agent use case.
- It shows SQL/analytics skills (DS) and agent orchestration (AIE) together.
- Evaluation is objective: query results can be compared against ground truth.

## Skills demonstrated
Text-to-SQL, schema linking, agent loop (plan → act → observe → reflect), sandboxed code execution, self-correction, automatic visualization, execution-accuracy evaluation, safety (read-only, query limits).

## Scope
**MVP**
- Sample database: an e-commerce dataset (e.g. **Olist Brazilian E-commerce** on Kaggle, or **Northwind/Chinook**) in DuckDB/Postgres.
- Tools: `list_tables`, `describe_table`, `run_sql` (read-only, timeout, LIMIT), `run_python` (sandbox) for charts.
- An agent loop with LangGraph or a hand-rolled loop; a maximum of N steps.
- Output: concise answer + table + chart + the SQL used (transparency).
- An eval set of 50–100 questions with ground-truth answers (query results verified by hand).

**Stretch**
- A semantic layer / data dictionary (business metric definitions) to reduce misinterpretation.
- Use `mcp-server-open-data` or an MCP Postgres server as tools.
- Benchmark on a subset of **BIRD** or **Spider 2.0**.
- Ask clarifying questions when a request is ambiguous.

## Architecture
```
User ─► Agent (LLM) ──► schema tools ─► DuckDB/Postgres (read-only)
            │  ▲            run_sql ────┘
            │  └── observe result / error ─► retry/fix
            └──► run_python (sandbox: Docker/E2B) ─► chart PNG
            ▼
   Answer + table + chart + SQL
```

## Tech stack
LangGraph (or Claude Agent SDK / a manual loop), DuckDB/Postgres, `sqlglot` (SQL validation/parsing), sandbox: Docker or E2B, pandas + plotly/matplotlib, Streamlit/Chainlit UI, Langfuse for tracing.

## Milestones
1. **Week 1:** Set up the DB + data dictionary; one-shot text-to-SQL baseline; build the eval set.
2. **Week 2:** Agent loop with tools + self-correction; measure the improvement.
3. **Week 3:** Python sandbox + charts; guardrails (read-only, limits, timeouts).
4. **Week 4:** Semantic layer (stretch), UI, tracing, eval report, demo video.

## Evaluation
| Metric | Notes |
|---|---|
| Execution accuracy | Result matches ground truth |
| Success rate by difficulty | easy / joins / complex aggregation / time series |
| Average steps & tokens per question | Efficiency |
| Self-correction rate | % of SQL errors the agent fixes itself |
| Latency & cost per question | Operations |

Compare: one-shot vs agent loop vs agent + semantic layer.

## Common pitfalls
- Letting the agent run `DROP`/`UPDATE`; require a read-only connection and `sqlglot` validation.
- Putting the whole large schema in the prompt; do schema retrieval.
- Evaluating by comparing SQL text; compare **execution results**.
- Running Python without a sandbox.

## Open-source angle
- Release the question/answer eval set for your sample DB and the harness that scores it.
- Contribute a fix or example to LangGraph, `sqlglot` or DuckDB's Python client.
- Write the sandbox runner as a reusable package with a security model documented.

## How to present it
- **CV:** "Built a data analyst agent (LangGraph + DuckDB) with sandboxed execution and self-correction; execution accuracy rose from X% (one-shot) to Y% on 100 business questions."

## References
- BIRD and Spider 2.0 benchmarks
- LangGraph and E2B documentation
- DIN-SQL / CHESS papers (text-to-SQL pipelines)
