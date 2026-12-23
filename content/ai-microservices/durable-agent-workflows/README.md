# ⏳ Durable Agent Workflows

> A long-running, human-in-the-loop agent on a durable execution engine that survives crashes, deploys and rate limits, compared with a plain agent loop.

> **Built:** [durable-agent-workflows](https://github.com/MAJIIDMN/durable-agent-workflows) runs one agent as a plain loop and as a durable workflow under injected failures; with killed workers the plain loop finishes 76 of 200 runs and the durable workflow all 200, with 1% of the tokens wasted. The durable version is slower in every scenario.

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
