# AI Gateway: Routing, Fallback, Semantic Cache & Budgets

**Level:** ⭐⭐ · **Role:** AI Engineer / ML Platform · **Estimate:** 3 weeks

Build a **gateway** in front of many LLM providers (commercial APIs + self-hosted models) that handles **routing** by request complexity (cheap model for easy requests, strong model for hard ones), **fallback** when a provider fails, a **semantic cache**, **rate limits & budgets** per team/API key, and cost logging. The headline claim: a significant cost reduction with quality preserved.

## Why it matters
- Almost every company using LLMs needs this layer (platform teams). FinOps for AI is increasingly important.
- It combines backend engineering, ML (routing classifier) and evaluation.

## Skills demonstrated
API gateway design, OpenAI-compatible APIs, classifier-based routing, semantic caching (embeddings + threshold), circuit breakers & retries, rate limiting, cost accounting, quality-vs-cost evaluation.

## Scope
**MVP**
- An OpenAI-compatible endpoint (`/v1/chat/completions`) with streaming.
- At least 3 backends: 1–2 commercial APIs + 1 local model (vLLM/Ollama).
- **Router:** a light classifier (embeddings + logistic regression, or a small model) predicts whether a request needs the strong model. Train it from labeled data (e.g. LLM-judge results on cheap-vs-strong answer pairs).
- **Fallback:** retry + circuit breaker; if the primary provider errors/times out, switch to a backup.
- **Semantic cache:** query embedding → lookup in Redis/Qdrant → if similarity > threshold, return the cached answer.
- **Budgets & rate limits:** per API key; reject with a clear message when quota is exhausted.
- Log every request: model, tokens, cost, latency, cache hit.

**Stretch**
- Compare with existing solutions (LiteLLM proxy, Envoy AI Gateway) and explain when building your own makes sense.
- Cache invalidation & per-tenant isolation (avoid leaking answers across users).
- Basic guardrails (PII masking) in the gateway.
- A per-team cost dashboard.

## Architecture
```
Client ─► Gateway (FastAPI)
            ├─ auth + rate limit + budget (Redis)
            ├─ semantic cache lookup ──hit──► response
            ├─ router (classifier) ──► choose model
            ├─ provider adapters + retry/circuit breaker ─► fallback
            └─ cost/latency logging ─► Postgres ─► dashboard
```

## Tech stack
FastAPI, `httpx` (async), Redis, Qdrant/Redis vector, sentence-transformers, scikit-learn, Postgres, Prometheus/Grafana, LiteLLM (comparison), Locust (load test).

## Milestones
1. **Week 1:** Basic gateway + 3 backends + cost logging + fallback.
2. **Week 2:** Routing data (cheap vs strong answers graded by a judge) → train the router; semantic cache.
3. **Week 3:** Budgets/rate limits, end-to-end evaluation, load test, dashboard, report.

## Evaluation
| Metric | Notes |
|---|---|
| Total cost vs "always strong model" | On replayed identical traffic |
| Quality (judge/eval set) vs "always strong model" | Should be nearly equal |
| Router cost–quality curve | At various thresholds |
| Cache hit rate & false hit rate | Cached answers that were wrong for the context |
| Availability when a provider is killed | A simple chaos test |
| Gateway latency overhead | Extra p95 |

## Common pitfalls
- A semantic cache threshold too low returns answers for different questions; measure the false hit rate.
- A cache shared across tenants leaks data.
- Evaluating the router on its own training data.
- Hardcoding provider API keys.

## Open-source angle
- Release it as a self-hostable gateway with a clear provider-plugin interface; contributors add providers.
- Publish your routing dataset (cheap vs strong answer pairs with judge labels) so others can train routers.
- Contribute to LiteLLM or RouteLLM (fixes, docs, new routers).

## How to present it
- **CV:** "Built a multi-provider AI gateway with a classifier router and semantic cache; cut LLM cost 58% on a 10k-request replay at 97% of strongest-model quality; 99.9% availability with the primary provider down."

## References
- RouteLLM (Ong et al., 2024), FrugalGPT (Chen et al., 2023)
- LiteLLM proxy, Envoy AI Gateway documentation
- Circuit breaker pattern (Martin Fowler)
