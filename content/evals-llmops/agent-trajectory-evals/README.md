# 🧭 Agent Trajectory Evals

> An evaluation suite for tool-using agents that checks end state, tool calls and policy compliance, and measures reliability with pass^k instead of a single lucky run.

![report](docs/images/report.png)

## Results (N tasks × k=5 runs)
| Agent / model | pass@1 | pass^5 | Tool-call F1 | Policy violations /100 | Cost/task |
|---|---|---|---|---|---|
| Baseline | | | | | |
| After fixes | | | | | |

Judge–human agreement (κ): 

## Quickstart
```bash
uv sync && cp .env.example .env
make eval AGENT=configs/data_analyst.yaml K=5
make report
```
