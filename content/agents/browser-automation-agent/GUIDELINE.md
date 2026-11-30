# Browser / Computer-Use Agent

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 4 weeks

An agent that operates a browser to complete real multi-step web tasks, for example "compare the price of product X across 3 sites and summarize in a table" or "fill the signup form from my résumé". The focus is **reliability**: success rate, error recovery and safety.

## Why it matters
- Computer-use / browser agents are a frontier of agentic AI; many labs and startups are building them.
- The technical problems are rich: perception (DOM vs screenshot), planning, error recovery and security (prompt injection from web pages).

## Skills demonstrated
Playwright automation, page representation (accessibility tree/DOM vs vision), agent planning, task-based evaluation, sandboxing, human-in-the-loop for risky actions.

## Scope
**MVP**
- An agent with Playwright; observations are a compact accessibility tree plus an optional screenshot.
- Actions: `goto`, `click`, `type`, `scroll`, `extract`, `done`.
- 20–40 evaluation tasks on sites you **may automate** (demo sites, sandboxes such as WebArena, or a web app you host locally).
- Human confirmation for sensitive actions (form submission; payments are forbidden).
- Trajectory logs (a screenshot per step) for debugging and demos.

**Stretch**
- Compare observations: DOM-only vs screenshot-only vs combined.
- Prompt injection tests: pages with hidden instructions; measure how often the agent is fooled and which mitigations work.
- Compare against libraries such as `browser-use` or the computer-use tools of LLM providers.

## Architecture
```
Task ─► Planner ─► loop: observe (a11y tree / screenshot) ─► choose action ─► Playwright ─► verify
                                   ▲                                              │
                                   └───────────────  error/recovery ◄─────────────┘
                   sensitive action ─► ask the user for confirmation
```

## Tech stack
Playwright (Python), an LLM with vision + tool use, `browser-use` (comparison), Docker for browser isolation, Langfuse for traces.

## Data / environment
- **WebArena** / **VisualWebArena** / **Mind2Web** (benchmarks), or a local web app (demo shop) you deploy yourself.
- Respect robots.txt and terms of service. Do not automate logins to real accounts or sites that forbid automation.

## Milestones
1. **Week 1:** Environment + 20 tasks + a simple baseline agent.
2. **Week 2:** Compact observations, planning, recovery; measure success rate.
3. **Week 3:** Human-in-the-loop, observation experiments, prompt-injection tests.
4. **Week 4:** Trajectory viewer, eval report, demo video.

## Evaluation
| Metric | Notes |
|---|---|
| Task success rate | Checked by an automatic validator per task |
| Average steps & time per task | Efficiency |
| Recovery rate | Tasks completed after an error |
| Injection susceptibility | % of poisoned pages that hijack the agent |
| Cost per task | Tokens × price |

## Common pitfalls
- Evaluation tasks without automatic validators make scoring subjective.
- The raw accessibility tree is too large; prune it.
- Running the agent against third-party production sites.

## Open-source angle
- Release your task suite and validators as a self-hostable benchmark app.
- Contribute failure reproductions or fixes to `browser-use`, Playwright or WebArena.
- Publish the injection test pages as an open red-team corpus (benign payloads only).

## How to present it
- **CV:** "Built a browser agent (Playwright + VLM) with X% success on 40 multi-step tasks; cut prompt-injection susceptibility from Y% → Z% by isolating instructions."

## References
- WebArena, Mind2Web, OSWorld
- `browser-use/browser-use` repo
- Computer-use documentation from Anthropic/OpenAI
