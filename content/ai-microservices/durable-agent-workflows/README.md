# ⏳ Durable Agent Workflows

> A long-running, human-in-the-loop agent on a durable execution engine that survives crashes, deploys and rate limits, compared with a plain agent loop.

## Results (N runs with injected failures)
| Implementation | Completion rate | Duplicate side effects | Wasted LLM spend | Recovery time |
|---|---|---|---|---|
| Plain async loop | | | | |
| Durable workflow | | | | |

## Quickstart
```bash
docker compose up -d        # engine + services
uv run worker &
uv run start --vendor samples/acme.json
make chaos
```
