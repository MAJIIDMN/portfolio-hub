# Agent Trajectory Evals

**Level:** ⭐⭐ · **Role:** AI Engineer · **Estimate:** 2–3 weeks

Build an **evaluation suite for tool-using agents** that looks at more than the final answer: which tools were called, with what arguments, in what order, whether policies were followed, and how **reliable** the agent is when the same task is run several times. Apply it to one of your own agents (for example `agents/data-analyst-agent` or `agents/a2a-agent-network`). The key question: **does your agent succeed consistently, and when it fails, where in the trajectory does it go wrong?**

## Why it matters
- Final-answer accuracy hides the problems that matter in production: wrong tool calls with side effects, policy violations, and agents that pass once but fail on the next run.
- Reliability metrics such as **pass^k** (all k runs succeed) are now standard in agent benchmarks like τ-bench, but rare in portfolios.
- It pairs naturally with `evals-llmops/eval-harness-ci-gate`: the same suite can gate agent changes in CI.

## Skills demonstrated
Agent evaluation design, simulated users, tool-call and argument matching, state-based checks, pass@k vs pass^k, LLM-as-judge for trajectories (calibrated), failure taxonomy, statistics on small samples.

## Scope
**MVP**
- 30–50 tasks for your agent, each with: a user goal, the expected **end state** (e.g. database rows, files, API calls made) and any **policy** rules (e.g. "never delete without confirmation").
- A **simulated user** (an LLM with a persona and hidden goal) for multi-turn tasks.
- Checks at three levels:
  - **Outcome:** end state matches (deterministic).
  - **Tool use:** required tools called, forbidden tools not called, arguments valid.
  - **Trajectory:** an LLM judge with a rubric for efficiency and policy compliance, calibrated on ~30 human-labeled trajectories.
- Every task run **k = 5** times; report pass@1, pass^k and variance.
- An HTML report with per-task drill-down into the trajectory.

**Stretch**
- Run the same suite against two models or two prompts and test whether the difference is significant.
- Port 10 tasks into an existing framework (Inspect AI or τ²-bench format) to show interoperability.
- Fault injection: tools that time out or return errors, and measure graceful recovery.
- Wire a smoke subset into CI with `eval-harness-ci-gate`.

## Architecture
```
Task (goal, policy, expected end state)
   │
   ├─► Simulated user ◄──► Agent under test ──► Tools (sandboxed, recorded)
   │                              │
   │                         trajectory.jsonl
   ▼                              ▼
Outcome check (state diff)   Tool-call check   Trajectory judge (rubric)
                 └──────────────┬──────────────┘
                     × k runs ─► pass@1, pass^k, failure taxonomy ─► report
```

## Tech stack
Python, Inspect AI or a small custom runner, Pydantic (task schema), OpenTelemetry/Langfuse traces as the trajectory source, an LLM judge, pandas + a bootstrap for CIs, Jinja2 for the HTML report. Reference: τ-bench / τ²-bench, BFCL (function-calling leaderboard).

## Milestones
1. **Week 1:** Task schema, 30 tasks, recorded tool sandbox, outcome checks.
2. **Week 2:** Simulated user, tool-use checks, k-run reliability metrics.
3. **Week 3:** Calibrated trajectory judge, failure taxonomy, report, CI hook.

## Evaluation
| Metric | Notes |
|---|---|
| pass@1 / pass^k | Success on a single run vs on all k runs |
| Tool-call precision / recall | Correct calls vs expected calls |
| Policy violation rate | Per 100 tasks |
| Judge–human agreement | Cohen's kappa on the labeled trajectories |
| Cost & steps per task | Efficiency |

## Common pitfalls
- Only checking the final message; agents can "say" success without doing it. Check the end state.
- Running each task once and calling it reliable.
- An unvalidated trajectory judge. Calibrate it, or keep it as a secondary signal.
- Simulated users that leak the goal too easily, making tasks trivial.

## Open-source angle
- Release the task set and simulated-user personas so others can benchmark their agents.
- Contribute tasks or scorers to Inspect AI, or adapters to τ²-bench.
- Publish the failure taxonomy as a short write-up.

## How to present it
- **CV:** "Built a trajectory-level eval suite for tool-using agents; exposed a gap between pass@1 (X%) and pass^5 (Y%) and cut policy violations by Z% after fixes."

## References
- τ-bench / τ²-bench (Sierra Research)
- Berkeley Function-Calling Leaderboard (BFCL)
- Inspect AI (UK AI Security Institute)
- Anthropic engineering blog: "Demystifying evals for AI agents"
