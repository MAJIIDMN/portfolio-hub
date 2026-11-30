# Multi-Agent Research Team

**Level:** ⭐⭐ · **Role:** AI Engineer · **Estimate:** 3 weeks

A multi-agent system that produces a research report from a single question: a **Planner** splits the question, parallel **Researchers** search and read sources, a **Critic** checks claims and gaps, and a **Writer** composes a cited report. The key question: **is multi-agent actually better than a single agent, and at what cost?**

## Why it matters
- The "deep research" pattern is hot and used by many products.
- It shows orchestration, parallelism, state management and report-quality evaluation.

## Skills demonstrated
Multi-agent orchestration (LangGraph/Agent SDK), parallel tool calls, role and handoff design, web-search tooling, report evaluation (LLM judge + rubric), cost analysis.

## Scope
**MVP**
- A graph: Planner → N Researchers (parallel) → Critic (loop, max 2×) → Writer.
- Tools: a web search API (Tavily/Brave/Exa), page fetch & extraction, shared notes (shared state).
- Output: a Markdown report with a URL citation per claim.
- A UI showing the trace (who did what) live.
- Eval: 20–30 research questions + a rubric (accuracy, completeness, citation quality, structure).

**Stretch**
- Ablation: single agent vs multi-agent vs multi-agent without critic.
- Automatic citation verification (does the URL really support the claim?).
- Budget control: token/cost cap per report.

## Architecture
```
Question ─► Planner ─► sub-questions ─┬─► Researcher 1 ─┐
                                       ├─► Researcher 2 ─┼─► shared notes ─► Critic ─(revise)─► Writer ─► report
                                       └─► Researcher N ─┘
```

## Tech stack
LangGraph or Claude Agent SDK / OpenAI Agents SDK, Tavily/Brave/Exa search API, `trafilatura` (content extraction), Langfuse (tracing), Streamlit/Chainlit.

## Milestones
1. **Week 1:** Single-agent baseline + eval set + rubric.
2. **Week 2:** Multi-agent graph + parallelism + critic loop + tracing.
3. **Week 3:** Ablation, citation verification, UI, evaluation report.

## Evaluation
| Metric | Notes |
|---|---|
| Rubric score (LLM judge, calibrated on 20 manual ratings) | Report quality |
| Citation precision | % of citations that truly support the claim |
| Unique sources | Coverage |
| Time & cost per report | Operations |

## Common pitfalls
- Multi-agent as theater: no evidence it beats a single agent.
- Cost explosion from an unbounded critic loop.
- Hallucinated citations/URLs; verify them.

## Open-source angle
- Release the question set, rubric and judge prompts so others can compare systems.
- Compare against open "deep research" projects (GPT-Researcher, STORM, open_deep_research) and contribute findings.
- Publish traces of your best and worst runs.

## How to present it
- **CV:** "Built a multi-agent research system (LangGraph) with parallel researchers and a critic; rubric score +X vs single agent at Y× cost; citation precision Z%."

## References
- Anthropic engineering blog: "How we built our multi-agent research system"
- LangGraph documentation (multi-agent, map-reduce)
- STORM (Stanford) for research-based article generation
