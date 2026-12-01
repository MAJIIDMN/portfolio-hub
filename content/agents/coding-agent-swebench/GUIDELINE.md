# Coding Agent on SWE-bench

**Level:** ⭐⭐⭐ · **Role:** AI Engineer / ML Engineer · **Estimate:** 4 weeks

Build a **minimal, readable coding agent** that takes a GitHub issue and a repository, explores the code, edits files, runs the tests in a sandbox and submits a patch. Evaluate it on a **SWE-bench Verified** subset and run honest ablations. The key question: **which parts of a coding agent actually move the resolve rate, and what does each resolved issue cost?**

## Why it matters
- Coding agents are one of the most commercially important agent categories, and SWE-bench is the benchmark everyone quotes.
- A small agent you fully understand (and can explain line by line in an interview) beats a fork of a large framework.
- It touches sandboxing, tool design, context management and evaluation all at once.

## Skills demonstrated
Agent loop and tool design (bash, file view/edit, search), sandboxed execution (Docker), context-window management on large repos, patch generation, benchmark evaluation with the official harness, ablation studies, cost accounting.

## Scope
**MVP**
- An agent loop with a small tool set: `bash` (in a container), `view_file`, `edit_file` (string replace), `search` (ripgrep), `submit`.
- Every run happens in an isolated Docker container per task; no network access from inside except what the task needs.
- Evaluation on a fixed, published subset of **SWE-bench Verified** (e.g. 50–100 instances) using the official evaluation harness.
- Logs of every trajectory (actions, observations, tokens) saved as JSONL.
- Baseline: the same model with a single prompt and no tools ("patch from the issue alone").

**Stretch**
- Ablations: with/without test execution, with/without a repo map, step budget 20 vs 50, two different models.
- Self-verification: the agent writes a reproduction test first, then fixes the bug.
- Run an open-weight model served locally (vLLM) and compare cost and resolve rate with an API model.
- A trajectory viewer (web UI) to replay any run step by step.
- Try one other benchmark (e.g. SWE-bench Multilingual or a Terminal-Bench-style task set) to check for overfitting.

## Architecture
```
Issue + repo ─► Docker sandbox (repo checked out at base commit)
                   ▲        │
          actions  │        │ observations (stdout, file contents, test results)
                   │        ▼
                 Agent loop (LLM + tools, step & token budget)
                   │
                   └─► submit ─► git diff ─► SWE-bench harness ─► resolved? + cost
```

## Tech stack
Python, Docker SDK, `swebench` (official harness), Anthropic/OpenAI SDK or LiteLLM, vLLM (stretch), ripgrep, a JSONL trajectory format, Streamlit or a static HTML trajectory viewer. Compare with `mini-swe-agent`, SWE-agent and OpenHands.

## Milestones
1. **Week 1:** Run the official harness on gold patches to confirm your setup; implement the no-tool baseline.
2. **Week 2:** Agent loop + sandbox + tools; first full run on the subset.
3. **Week 3:** Failure analysis (categorize 20 failures), fixes, ablations.
4. **Week 4:** Open-weight comparison or self-verification, trajectory viewer, report.

## Evaluation
| Metric | Notes |
|---|---|
| Resolve rate (%) | Official harness, fixed subset, with a 95% CI |
| Cost per resolved issue | Total spend / resolved count |
| Avg steps and tokens per task | Efficiency |
| Failure categories | Wrong file, wrong fix, broke other tests, ran out of budget, ... |
| Ablation deltas | Each component's contribution to the resolve rate |

## Common pitfalls
- Reporting on a hand-picked subset. Publish the exact instance IDs and pick them before you start tuning.
- Leaking the answer: the agent must not see the gold patch or the hidden tests.
- Running untrusted code outside a container.
- Comparing with leaderboard numbers that used a different subset, model or budget.
- Unbounded loops burning money; enforce step and cost caps.

## Open-source angle
- Release the agent as a small, well-documented package (aim for a few hundred lines of core logic).
- Publish all trajectories and the failure taxonomy so others can learn from them.
- Contribute fixes or docs to the SWE-bench harness, mini-swe-agent or OpenHands when you hit rough edges.

## How to present it
- **CV:** "Built a ~500-line coding agent with sandboxed tool use; X% resolve rate on a 100-instance SWE-bench Verified subset at $Y per resolved issue; ablations showed test execution adds +Z points."

## References
- SWE-bench and SWE-bench Verified: https://www.swebench.com
- mini-swe-agent and SWE-agent (Princeton/Stanford)
- OpenHands (All Hands AI)
- Anthropic engineering blog posts on building effective agents and on SWE-bench
