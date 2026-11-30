# 🤖📈 Data Analyst Agent

> Ask business-data questions in natural language; the agent writes SQL, runs it in a sandbox, fixes its own errors, and returns charts and insight.

![demo](docs/images/demo.gif)

## Results (N business questions)
| Variant | Execution acc. | Easy | Joins | Complex aggregation | Avg steps | Cost/question |
|---|---|---|---|---|---|---|
| One-shot text-to-SQL | | | | | 1 | |
| Agent loop | | | | | | |
| Agent + semantic layer | | | | | | |

## Safety
- Read-only DB connection, SQL validated with `sqlglot`, timeouts & LIMIT
- Python executed in an isolated container

## Quickstart
```bash
docker compose up -d
uv sync && make data && make eval && make serve
```
