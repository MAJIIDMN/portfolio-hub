# A2A Agent Network

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 3–4 weeks

Build a small network of **independent agents that talk to each other over the Agent2Agent (A2A) protocol**. Each specialist agent is written with a *different* framework (for example LangGraph, Google ADK and the Claude Agent SDK), runs as its own service, and publishes an **Agent Card**. A host agent discovers them, delegates tasks, streams progress, handles `input-required` hand-backs to a human, and composes the final answer. The key question: **what does a standard agent-to-agent protocol cost and buy you compared with calling the same agents in-process?**

## Why it matters
- MCP connects an agent to *tools*; A2A connects an agent to *other agents* it cannot see inside. Most real systems will need both, and few portfolios show the second.
- A2A reached a stable **v1.0** spec in 2026 under the Linux Foundation, with official SDKs in several languages, so it is a safe skill to invest in.
- It forces real distributed-systems thinking: discovery, auth, long-running tasks, retries, timeouts, partial failure and tracing across process boundaries.

## Skills demonstrated
Protocol-level integration (JSON-RPC 2.0, SSE streaming, push notifications), framework-agnostic agent design, task lifecycle and state machines, service auth (OAuth2 / API keys, signed Agent Cards), distributed tracing (OpenTelemetry), failure injection, conformance testing.

## Scope
**MVP**
- **3 specialist agents**, each a separate service built with a different framework, for a concrete domain such as travel planning or open-data analysis:
  - e.g. a *data agent* (reuses `agents/mcp-server-open-data` as its MCP tool), a *research agent* (web search + citations) and a *writer/report agent*.
- Each agent serves an **Agent Card** at `/.well-known/agent-card.json` declaring skills, input/output modes, capabilities (streaming, push notifications) and security schemes.
- A **host agent** that reads the cards, picks agents by skill, sends tasks, consumes streamed status/artifact updates, and merges the results.
- Full **task lifecycle**: `submitted → working → input-required → completed / failed / canceled`, including one flow where a specialist pauses for user input and the host relays it.
- Docker Compose to start the whole network locally; a minimal UI showing the cross-agent trace live.
- Eval: 20–30 end-to-end tasks with checkable outcomes.

**Stretch**
- **Interop proof:** swap one of your agents for a third-party A2A agent (or a different-language SDK) without touching the host.
- **Push notifications** for long-running tasks (webhook back to the host) instead of holding a stream open.
- **Signed Agent Cards** and per-agent OAuth2 scopes; reject unsigned or tampered cards.
- An **MCP ↔ A2A bridge**: expose any A2A agent as an MCP tool, so Claude Desktop/Cursor can call it.
- A tiny **agent registry** service (search cards by skill) instead of hard-coded URLs.
- Run the official A2A conformance test kit against each agent and publish the results.

## Architecture
```
                    ┌─ GET /.well-known/agent-card.json ─┐
User ─► Host agent ─┤                                    ├─► Registry (stretch)
          │         └────────────────────────────────────┘
          │  A2A (JSON-RPC / SSE / push)
          ├──────────► Data agent      (LangGraph)    ──► MCP: open-data server
          ├──────────► Research agent  (Google ADK)   ──► web search
          └──────────► Writer agent    (Claude Agent SDK)
                             │
       OpenTelemetry traces ─┴─► Jaeger / Langfuse   (one trace across all agents)
```

## Tech stack
`a2a-sdk` (Python) and optionally the JS/Go SDK for one agent, LangGraph, Google ADK, Claude Agent SDK, FastAPI/Starlette + uvicorn, MCP SDK, OpenTelemetry + Jaeger or Langfuse, Docker Compose, `toxiproxy` (latency/failure injection), Streamlit or a small React UI.

## Milestones
1. **Week 1:** Read the v1.0 spec; one agent + Agent Card + host that sends a task and gets a result. Write the eval tasks and the in-process baseline (same agents as plain function calls).
2. **Week 2:** All three agents on different frameworks, streaming, `input-required` flow, cancellation, Docker Compose.
3. **Week 3:** Auth, tracing across services, failure injection (timeouts, a crashed agent, slow network) and recovery policies.
4. **Week 4:** Interop swap, conformance results, benchmark report, demo video.

## Evaluation
| Metric | Notes |
|---|---|
| Task success rate | Over the end-to-end eval set, A2A network vs in-process baseline |
| Protocol overhead | Added latency (p50/p95) and payload size per delegation |
| Resilience | Success rate under injected failures: agent down, 2 s latency, dropped stream |
| Recovery time | Time from failure to completed task (retry / reroute to another agent) |
| Conformance | Pass rate on the official A2A test kit per agent |
| Swap cost | Lines changed in the host to replace one agent with a third-party one (target: 0) |
| Cost per task | Tokens and USD across all agents |

## Common pitfalls
- Building a "multi-agent" system where every agent is the same LLM with a different prompt. Use A2A where agents are genuinely owned or deployed separately; say so when in-process would be simpler.
- Coding against an outdated draft. The spec changed between 0.x and 1.0 (card path, field names, transports); pin the spec and SDK versions.
- Treating Agent Cards as trusted input. A card's skill descriptions end up in the host's prompt, so they are a prompt-injection channel; validate and, ideally, verify signatures.
- No timeouts or cancellation, so one stuck agent hangs the whole task.
- Losing the trace at process boundaries; propagate trace context in every request.

## Open-source angle
- Contribute a sample (e.g. a LangGraph or Claude Agent SDK agent) or a bug fix to the official A2A samples or SDK repos.
- Publish the MCP ↔ A2A bridge or the registry as a small PyPI package.
- Release the eval tasks and failure-injection scenarios so others can test their A2A agents against them.
- Report any conformance gaps you find upstream with minimal reproductions.

## How to present it
- **CV:** "Built a cross-framework agent network on the A2A v1.0 protocol (LangGraph, Google ADK, Claude Agent SDK); X% task success under injected failures, +Y ms p95 overhead per delegation vs in-process; swapped in a third-party agent with zero host changes."
- **Blog post:** "MCP vs A2A in practice: when you need a protocol between agents, and when you don't."

## References
- A2A protocol specification and docs: https://a2a-protocol.org
- A2A GitHub organization (spec, SDKs, samples, conformance kit): https://github.com/a2aproject
- Model Context Protocol docs: https://modelcontextprotocol.io
- Related portfolio projects: `agents/mcp-server-open-data` (tool for the data agent), `agents/multi-agent-research-team` (in-process counterpart), `evals-llmops/agent-trajectory-evals` (evaluate the network)
