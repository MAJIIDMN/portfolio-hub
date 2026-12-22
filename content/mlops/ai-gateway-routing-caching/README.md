# 🚦 AI Gateway

> A single OpenAI-compatible endpoint in front of many LLMs: complexity-based routing, automatic fallback, semantic cache and per-team budgets.

> **Built:** [ai-gateway-routing-caching](https://github.com/MAJIIDMN/ai-gateway-routing-caching) replays MMLU and GSM8K traffic through two simulated models: routing plus a semantic cache keeps 97.4% of strong-only quality at 20.3% of its cost, with 100% availability when a provider fails. Runs with real providers are still to come. It runs on [gatewaykit](https://github.com/MAJIIDMN/gatewaykit).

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
