# Generative UI Web App

**Level:** ⭐⭐ · **Role:** Full-stack / AI Engineer · **Estimate:** 2–3 weeks

Build an **AI-native web app** where the model does not only return text but **streams real UI components** (tables, charts, forms, cards) chosen and filled through tool calls, with server-side rendering, streaming and human confirmation for actions. Then make the app **agent-readable**: structured endpoints and documentation that other AI agents can use. The key question: **does generative UI make users finish tasks faster and with fewer errors than a chat-only interface, and how do you keep it safe and fast?**

## Why it matters
- "AI-first" product UIs are a leading web trend in 2026; full-stack frameworks and AI SDKs now support streaming components from the server.
- It joins frontend craft (streaming, suspense, accessibility) with LLM engineering (tool calling, structured output, evaluation).
- The web is increasingly read by agents as well as people, so designing for both is a forward-looking skill.

## Skills demonstrated
Streaming UI (React Server Components / server actions or framework equivalents), tool calling with typed schemas, structured output validation, optimistic and confirm-before-act patterns, accessibility of dynamic content, prompt-injection defence for UI actions, UX evaluation (task success, time on task), agent-readable endpoints (OpenAPI, MCP).

## Scope
**MVP**
- A domain app, e.g. a travel or personal-finance assistant over open data.
- The model can render a fixed library of typed components (flight table, price chart, booking form, comparison card) through tool calls; arguments validated against schemas.
- Streaming: components appear progressively with skeletons; errors are recoverable.
- Every side-effecting action requires explicit user confirmation in the UI.
- **Baseline:** the same assistant as plain chat (text + markdown only).
- A small usability study (5–8 people) or a scripted task benchmark comparing both.

**Stretch**
- Expose the app's capabilities as an MCP server and an OpenAPI spec so other agents can use it.
- Accessibility audit of streamed components (screen reader announcements, focus management).
- Evals for component choice: did the model pick the right component with valid props?
- Cost/latency budget: route simple queries to a small model.

## Architecture
```
User ─► Web app (server-first) ─► LLM with tools ─► render_component(name, props) ─► schema check
             │                                                │
             └── streamed UI (skeleton → component) ◄─────────┘
                          │
               confirm-before-act ─► domain APIs
               MCP server / OpenAPI ─► other agents (stretch)
```

## Tech stack
Next.js (App Router) or SvelteKit/Nuxt, Vercel AI SDK or a similar streaming toolkit, Zod/Pydantic schemas, an LLM API, Recharts/visx, Playwright + axe-core, MCP SDK (stretch), Langfuse for traces.

## Milestones
1. **Week 1:** Component library, tool schemas, chat baseline.
2. **Week 2:** Generative UI with streaming and confirmations, component-choice evals.
3. **Week 3:** User study or task benchmark, accessibility, MCP endpoint, report.

## Evaluation
| Metric | Notes |
|---|---|
| Task success rate & time on task | Generative UI vs chat baseline |
| Valid component calls | % with schema-valid props |
| Time to first component | Streaming latency |
| Accessibility violations | axe-core count |
| Unsafe action attempts blocked | From injected content |

## Common pitfalls
- Letting the model emit arbitrary HTML/JS. Only allow typed components from a fixed library.
- Side effects without confirmation.
- Ignoring accessibility of content that appears dynamically.
- No baseline, so "better UX" is only an impression.

## Open-source angle
- Publish the component library and the component-choice eval set.
- Contribute examples to the AI SDK or framework docs.

## How to present it
- **CV:** "Built a generative-UI assistant streaming typed React components via tool calls; task success +X% and time on task −Y% vs chat-only in a usability test; zero unconfirmed side effects."

## References
- Vercel AI SDK documentation (generative UI, streaming)
- React Server Components documentation
- Model Context Protocol documentation
- Related: `web/server-first-rendering-benchmark`, `agents/mcp-server-open-data`
