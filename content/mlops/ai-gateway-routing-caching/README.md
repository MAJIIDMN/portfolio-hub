# 🚦 AI Gateway

> A single OpenAI-compatible endpoint in front of many LLMs: complexity-based routing, automatic fallback, semantic cache and per-team budgets.

## Results (replay of N requests)
| Strategy | Cost | Quality (vs strong model) | p95 latency | Cache hit |
|---|---|---|---|---|
| Always strong model | 100% | 100% | | – |
| Always cheap model | | | | – |
| Router | | | | – |
| Router + semantic cache | | | | |

![cost-quality](docs/images/cost_quality.png)

## Resilience
| Scenario | Success rate |
|---|---|
| Primary provider down | |

## Usage
```bash
docker compose up -d
curl localhost:8080/v1/chat/completions -H "Authorization: Bearer team-a-key" -d '{"model":"auto","messages":[...]}'
```
