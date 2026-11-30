# 🛡️ Red-Teaming & Guardrails

> Structured red-teaming of your own RAG agent, with layered guardrails measured on attack success rate vs over-blocking.

## Threat model
See [docs/THREAT_MODEL.md](docs/THREAT_MODEL.md).

## Results
| Configuration | Total ASR | Direct inj. | Indirect inj. | Exfiltration | Over-blocking | +Latency |
|---|---|---|---|---|---|---|
| No guardrails | | | | | | 0 |
| + Input classifier | | | | | | |
| + Spotlighting | | | | | | |
| + Least privilege + HITL | | | | | | |
| + Output filter | | | | | | |

## Ethics
All testing was done on systems I own. The full attack dataset is not published.

## Quickstart
```bash
uv sync && make target && make attack && make report
```
