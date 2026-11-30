# ✅ LLM Eval Harness + CI Gate

> Every PR that changes a prompt, model or retrieval step is evaluated automatically, and fails if quality drops significantly.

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
