# Agent-Ready Web App with WebMCP

**Level:** ⭐⭐ · **Role:** Full-stack Engineer / AI Engineer · **Estimate:** 2–3 weeks

Make an existing web app **usable by AI agents through structured tools instead of screenshots**. With **WebMCP**, a page declares its capabilities (search, add to cart, book a slot, submit a form) as typed tools that a browser agent can call directly, while the user stays in the loop for consequential actions. Build the same flows twice: one version agents must drive by "looking" at the UI, one with WebMCP tools. The key question: **how much more reliable, faster and safer is an agent on a site that describes itself?**

## Why it matters
- The agentic web was the dominant thread at W3C TPAC 2026. WebMCP is developed by Google and Microsoft through the W3C and runs as an origin trial in Chrome (from 149) and Edge (from 150).
- Real deployments exist: Shopify shipped WebMCP tools to every Liquid storefront in August 2026 and Checkout WebMCP in September 2026.
- Few portfolios show it yet, and the work joins frontend, API design, security and agent evaluation in one demo.

## Skills demonstrated
Declarative (form attributes) and imperative (JavaScript) WebMCP tool registration, JSON Schema tool design, consent UX for consequential actions, progressive enhancement, authorization and delegation, prompt-injection defence, browser-agent evaluation, accessibility (the same semantics help screen readers and agents).

## Scope
**MVP**
- A small but realistic app (shop, clinic booking, or event tickets) with 4–6 core flows.
- WebMCP tools for every flow: read tools (search, details) and write tools (add, book, pay), with consequential actions flagged so the agent must ask the user.
- Graceful fallback: browsers without WebMCP see the normal site; nothing breaks.
- A task suite of 30+ user goals ("book the cheapest Tuesday slot for two").
- **Baseline:** the same tasks run by a screenshot/DOM browser agent on the plain site.

**Stretch**
- Mirror the same capabilities as a server-side MCP endpoint and compare the two paths.
- Adversarial content: product reviews that contain injected instructions; measure whether tools and consent hold.
- Per-tool rate limits and an audit log of agent-initiated actions.
- Lint rule or test helper that fails CI when a form lacks tool metadata.

## Architecture
```
Browser agent ──(WebMCP tool call)──► page tool handler ──► app API ──► DB
       │                                   │
       │                      consequential? ──► user confirmation UI
       └──(baseline: screenshots + clicks)──► same page without tools
Task suite ─► runner ─► success, steps, time, tokens, unsafe actions
```

## Tech stack
Any modern framework (Next.js, SvelteKit, Astro + islands), the WebMCP origin trial in Chrome or Edge, Zod/JSON Schema for tool inputs, Playwright for the baseline agent and harness, an LLM agent (Claude or similar), Postgres or SQLite, OpenTelemetry for tracing tool calls.

## Milestones
1. **Week 1:** App and flows; declarative tools on forms; origin-trial token; manual agent run.
2. **Week 2:** Imperative tools, consent for consequential actions, task suite and baseline agent.
3. **Week 3:** Adversarial tests, metrics, write-up, short demo video.

## Evaluation
| Metric | Notes |
|---|---|
| Task success rate | WebMCP vs screenshot/DOM agent, same tasks and model |
| Steps and wall-clock time per task | Includes user confirmations |
| Tokens / cost per task | Screenshots are expensive |
| Unsafe actions | Consequential actions taken without confirmation (target: 0) |
| Injection resistance | Share of injected instructions that change agent behaviour |
| Fallback correctness | Site works fully in browsers without WebMCP |

## Common pitfalls
- Treating tools as a second, unauthenticated API. Tool handlers must enforce the same auth and validation as the UI.
- Exposing "pay" or "delete" without a consequential flag and explicit user confirmation.
- Tool descriptions written for humans, not models: vague names, missing units, untyped enums.
- Relying on a trial API without a fallback; origin trials end and shapes change.

## Open-source angle
- Publish the task suite and harness so other sites can measure their own agent-readiness.
- A small library of tool-definition helpers for your framework.
- Report spec feedback (with evidence) to the WebMCP community group.

## How to present it
- **CV:** "Made a booking app agent-ready with WebMCP; agent task success rose from X% (screenshot agent) to Y%, cost per task fell Z%, with zero unconfirmed payments across N adversarial tasks."

## References
- Chrome for Developers: Agent-friendly websites / WebMCP docs
- W3C, "W3C and the State of the Web in the AI Era" (2026)
- Shopify Engineering, "Shipping WebMCP tools in storefronts and Checkout" (Dec 2026)
- Related: `web/generative-ui-web-app`, `agents/browser-automation-agent`, `agents/mcp-server-open-data`, `evals-llmops/red-teaming-guardrails`
