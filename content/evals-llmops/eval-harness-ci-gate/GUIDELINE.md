# Eval Harness + CI Quality Gate

**Level:** ⭐⭐ · **Role:** AI Engineer / ML Engineer · **Estimate:** 2–3 weeks

Build an **evaluation harness** for an LLM application (ideally your RAG app from `rag/grounded-rag-abstention`) and wire it into **GitHub Actions**: every pull request that changes a prompt, model or retrieval step is evaluated automatically, results are commented on the PR, and the **PR fails if quality drops** beyond a threshold.

## Why it matters
- Evaluation is the differentiator most often named in AI Engineer job posts. Teams that cannot measure quality cannot ship safely.
- It applies software-engineering discipline (testing, CI/CD) to non-deterministic systems.

## Skills demonstrated
Eval dataset design, deterministic metrics + LLM-as-judge, regression testing, statistics for comparison (CIs, paired tests), CI/CD, cost control, reporting.

## Scope
**MVP**
- A versioned eval dataset (JSONL) with categories: factual, unanswerable, multi-hop, adversarial.
- Metrics:
  - Deterministic: exact/contains match, valid format (JSON schema), citation present, latency, cost.
  - LLM judge: correctness, faithfulness (with explicit rubrics).
- CLI: `evals run --config configs/x.yaml` → JSON results + Markdown summary.
- GitHub Actions: runs on every PR, posts a **main vs PR** comparison table, fails if the primary metric drops beyond a threshold.
- Caching of LLM calls to keep CI cost low.

**Stretch**
- Significance tests (bootstrap / paired test) so the gate does not fail on noise.
- A "smoke" subset (fast, every PR) vs a "full" run (nightly).
- A dashboard of quality trends over time.
- Compare with existing tools: promptfoo, DeepEval, Inspect AI, Braintrust/LangSmith.

## Architecture
```
PR opened ─► GitHub Actions ─► evals run (baseline=main, candidate=PR)
                                   │  cache LLM calls
                                   ▼
                        results.json ─► compare + significance ─► PR comment (table)
                                                                └─► exit 1 on regression
```

## Tech stack
Python with your own pytest-style runner, or promptfoo/DeepEval/Inspect AI; Pydantic; `diskcache`; GitHub Actions; `gh` CLI / API for PR comments; scipy/numpy for bootstrap.

## Milestones
1. **Week 1:** Eval dataset + deterministic metrics + CLI.
2. **Week 2:** LLM judge with rubrics; caching; GitHub Actions + PR comment.
3. **Week 3:** Significance tests, smoke vs full, a demo PR that deliberately breaks the prompt and gets caught by the gate.

## Evaluation (evaluating the evaluator)
| Metric | Notes |
|---|---|
| Regression detection | Create 5–10 deliberately bad PRs; how many are caught? |
| False alarm rate | Neutral PRs wrongly failed |
| CI time & cost per PR | Must be practical (target: < 5 min, < $0.50 for smoke) |

## Common pitfalls
- An eval set too small, so noise exceeds signal.
- An uncalibrated LLM judge (see `calibrated-llm-judge`).
- API keys leaking in CI logs; use GitHub Secrets and do not run on fork PRs without protection.

## Open-source angle
- Package the harness as a reusable GitHub Action or PyPI tool that other repos can adopt.
- Contribute a plugin, provider or bug fix to promptfoo, DeepEval or Inspect AI.
- Publish your "deliberately bad PRs" as a public test suite for eval tools.

## How to present it
- **CV:** "Built an eval harness + CI gate for a RAG app; caught 9/10 synthetic regressions with <5% false alarms, CI cost <$0.30 per PR."
- **Demo:** a screenshot of the automatic PR comment with the comparison table is very persuasive to recruiters.

## References
- Hamel Husain: writing on LLM evals
- promptfoo, DeepEval, Inspect AI (UK AISI) documentation
- Anthropic docs: "Create strong empirical evaluations"
