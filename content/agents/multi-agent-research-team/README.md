# 🧑‍🔬 Multi-Agent Research Team

> A Planner, parallel Researchers, a Critic and a Writer collaborate on cited research reports, with evidence on whether multi-agent is worth the cost.

> **Built:** [multi-agent-research-team](https://github.com/MAJIIDMN/multi-agent-research-team) splits a question across parallel researchers, a critic and a writer; offline, the team raises key-fact recall from 0.70 (single agent) to 0.87, and researchers can buy open data through a capped x402 wallet. Live runs with real models are still to come. It runs on [researchkit](https://github.com/MAJIIDMN/researchkit).

![trace](docs/images/trace.gif)

## Results (N questions)
| System | Rubric score | Citation precision | Unique sources | Time | Cost |
|---|---|---|---|---|---|
| Single agent | | | | | |
| Multi-agent, no critic | | | | | |
| Multi-agent + critic | | | | | |

## Quickstart
```bash
uv sync && cp .env.example .env && make serve
```
