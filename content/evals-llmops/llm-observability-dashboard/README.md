# 📡 LLM Observability Stack

> Tracing, cost/latency metrics, online eval, topic drift and alerts for an LLM app, tested with simulated incidents.

![dashboard](docs/images/dashboard.png)

## What is monitored
| Signal | Source | Alert |
|---|---|---|
| p95 latency per stage | traces | > X ms |
| Error rate | metrics | > Y% |
| Faithfulness (5% sample) | online judge | drop > Z |
| New topics | drift job | daily |

## Simulated incidents
| Incident | Time-to-detect | Postmortem |
|---|---|---|
| Model swapped for a weaker version | | [link](docs/postmortem-01.md) |

## Quickstart
```bash
docker compose up -d && make load && open http://localhost:3000
```
