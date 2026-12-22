# ✅ LLM Eval Harness + CI Gate

> Every PR that changes a prompt, model or retrieval step is evaluated automatically, and fails if quality drops significantly.

> **Built:** [eval-harness-ci-gate](https://github.com/MAJIIDMN/eval-harness-ci-gate) gates every PR on a 102-question RAG eval with paired statistics and posts the comparison as a PR comment; it caught 9 of 9 seeded regressions and raised 0 false alarms on 2 neutral branches. It runs on [evalkit](https://github.com/MAJIIDMN/evalkit) and [ragkit](https://github.com/MAJIIDMN/ragkit).

![pr-comment](docs/images/pr_comment.png)

## Features
- Versioned eval datasets by category
- Deterministic metrics + rubric-based LLM judge
- Main vs PR comparison with bootstrap CIs
- LLM call caching to keep CI cost down

## Gate validation results
| Scenario | Count | Caught |
|---|---|---|
| Synthetic regression PRs | | |
| Neutral PRs (false alarms) | | |

## Usage
```bash
uv sync
evals run --config configs/rag.yaml
evals compare runs/main.json runs/pr.json
```

## Use it in your repo
```yaml
- uses: <you>/llm-eval-gate@v1
```
