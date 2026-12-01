# Durable Agent Workflows

**Level:** ⭐⭐⭐ · **Role:** AI Engineer / ML Engineer · **Estimate:** 3 weeks

Run a **long-lived AI agent** (minutes to days) on a **durable execution engine** so that crashes, deploys, rate limits and human approvals never lose progress. Every LLM call and tool call becomes a recorded, retryable step; a crashed worker resumes exactly where it stopped. The key question: **how much more reliable and cheaper is an agent on durable execution than the same agent as a plain process, under realistic failures?**

## Why it matters
- Agents that run for a long time, wait for people, or call flaky APIs fail in ways a simple loop cannot handle. Durable execution (Temporal, Restate, DBOS, Inngest, ...) has become a common answer in 2026.
- Re-running a failed agent from scratch wastes money on LLM calls already paid for.
- It bridges distributed-systems engineering and agent engineering, a strong interview story.

## Skills demonstrated
Workflow-as-code, deterministic replay, activities/steps and retry policies, timers and signals for human-in-the-loop, idempotent side effects, saga/compensation, worker scaling, versioning running workflows, failure injection, cost analysis.

## Scope
**MVP**
- A realistic multi-step agent, e.g. "vendor onboarding": gather documents, extract data with an LLM, check sanctions/open registries, **wait for human approval**, then create records in two downstream services.
- Implement it twice:
  1. **Plain agent loop** (async Python, in-memory state).
  2. **Durable workflow**: each LLM/tool call is an activity with timeouts and retries; approval is a signal with a timer (escalate after 24 h).
- Failure injection harness: kill workers mid-run, inject LLM 429/500s, network partitions, and a deploy during a run.
- Compensation: if the last step fails, undo earlier side effects (saga).
- A small UI showing running workflows, their history and pending approvals.

**Stretch**
- Compare two engines (e.g. Temporal vs Restate or DBOS) on code size and behaviour.
- **Workflow versioning:** change the agent's logic while old runs are still in flight.
- Store large LLM outputs in object storage and keep only references in workflow history.
- Expose the workflow as an A2A agent or MCP tool so other agents can start and query it.

## Architecture
```
API ─► start workflow ──► Durable engine (history, timers, retries)
                               │
            ┌──────────────────┼────────────────────┐
     LLM activity      Tool activities         Human signal (approve / reject, 24 h timer)
            │          (registry, sanctions,         │
            │           CRM, ERP services)           │
            └──────── compensation on failure ◄──────┘
Workers (scalable, can crash and resume) · traces + metrics
```

## Tech stack
Temporal (Python SDK) or Restate/DBOS, FastAPI, PostgreSQL, an LLM API or vLLM, MinIO/S3 for large payloads, OpenTelemetry, Docker Compose / Kubernetes, `toxiproxy` or custom chaos scripts.

## Milestones
1. **Week 1:** Agent logic + plain loop + downstream mock services + failure injection harness.
2. **Week 2:** Durable version with activities, retries, signals, timers and compensation.
3. **Week 3:** Chaos experiments, versioning, UI, report.

## Evaluation
| Metric | Notes |
|---|---|
| Completion rate under injected failures | Plain loop vs durable |
| Duplicate side effects | Records created twice (target: 0) |
| Wasted LLM spend | Tokens re-spent after failures |
| Recovery time | Crash → resumed |
| Code complexity | LOC and concepts added by the engine |

## Common pitfalls
- Non-deterministic code inside workflow logic (random, time, direct I/O). All I/O belongs in activities.
- Side effects without idempotency keys, which duplicate on retry.
- Huge payloads in workflow history; store references instead.
- Using a durable engine for a 2-second request where a simple retry would do.

## Open-source angle
- Publish the failure-injection harness and the paired implementations as a reference.
- Contribute an agent sample or docs to the engine you used.
- Write up the comparison with numbers.

## How to present it
- **CV:** "Moved a multi-day approval agent onto Temporal; completion under injected failures rose from X% to Y%, zero duplicate side effects, Z% less wasted LLM spend."

## References
- Temporal documentation and its AI agent guides; Restate and DBOS documentation
- Microservices.io: saga pattern
- Related: `agents/a2a-agent-network`, `ai-microservices/event-driven-ai-pipeline`
