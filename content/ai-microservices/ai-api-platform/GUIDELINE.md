# Multi-Tenant AI API Platform

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / Backend-minded AI Engineer · **Estimate:** 4 weeks

Build the **backend platform** that sits around an AI model when it becomes a product: a public API with **API keys and tenants**, **rate limits and quotas**, **async jobs with webhooks**, **usage metering and billing**, and an admin dashboard, split into microservices behind an API gateway. The key question: **can the platform enforce fair limits, bill accurately and stay up when one tenant floods it?**

## Why it matters
- Every AI startup and internal AI platform team builds this layer. It is where most of the engineering, and most incidents, happen.
- It demonstrates backend and distributed-systems skills (auth, consistency, metering, multi-tenancy) that make an AI engineer far more hireable.
- It pairs with `mlops/ai-gateway-routing-caching` (model routing) by adding the product and tenant layer in front.

## Skills demonstrated
API design (OpenAPI, versioning), API gateway, authN/authZ (API keys, OAuth2/JWT), multi-tenancy and isolation, distributed rate limiting (token bucket in Redis), async job processing and webhooks with signatures and retries, usage metering with exactly-once accounting, gRPC between services, observability, load and abuse testing.

## Scope
**MVP**
- Services:
  1. **gateway** (Envoy/Kong or a custom FastAPI/Go edge): auth, rate limiting, routing.
  2. **identity**: tenants, users, API keys (hashed), scopes.
  3. **inference**: sync endpoints (chat, embeddings) that call a model backend (vLLM or an API).
  4. **jobs**: async batch jobs (e.g. document summarization) with a queue, status API and **signed webhooks**.
  5. **metering**: consumes usage events (tokens, requests) and aggregates per tenant per hour.
- Per-tenant **rate limits** (requests/min, tokens/min) and monthly **quotas** with clear `429` responses and headers.
- Services talk over gRPC internally and REST externally; OpenAPI docs published.
- Observability: per-tenant metrics, traces, structured logs.

**Stretch**
- **Billing:** turn metered usage into invoices with Stripe (test mode) or an open-source billing engine; reconcile metered vs model-reported tokens.
- **Noisy-neighbour isolation:** priority tiers and fair queuing so one tenant's flood does not hurt others.
- Streaming responses (SSE) through the gateway with mid-stream usage accounting.
- Admin dashboard: tenants, usage, errors, top consumers.
- Deploy on Kubernetes with per-service autoscaling and a canary for the inference service.

## Architecture
```
Client (API key) ─► Gateway (auth · rate limit · routing)
                       │ gRPC
      ┌────────────────┼──────────────────┬──────────────┐
   identity        inference           jobs (queue)    admin UI
   (Postgres)    (vLLM / API)        ──► webhooks
                       │                  │
                       └── usage events ──┴──► metering ─► billing (stretch)
             Redis (rate limits) · Kafka/NATS (usage) · OpenTelemetry · Grafana
```

## Tech stack
Go or Python (FastAPI) services, gRPC + Protobuf, Envoy/Kong or a custom gateway, PostgreSQL, Redis, Kafka/NATS, Celery/Arq or a durable engine for jobs, vLLM or an LLM API, OpenTelemetry, Prometheus/Grafana, k6 or Locust, Docker Compose, Kubernetes, Stripe test mode (stretch).

## Milestones
1. **Week 1:** API design, gateway, identity, API keys, one inference endpoint.
2. **Week 2:** Rate limiting and quotas, usage events, metering.
3. **Week 3:** Async jobs + signed webhooks, observability, load tests.
4. **Week 4:** Noisy-neighbour tests, billing or admin UI, Kubernetes deploy, write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Gateway overhead | Added p95 latency vs calling the model directly |
| Rate-limit accuracy | Allowed vs configured limit under burst load |
| Metering accuracy | Metered tokens vs ground truth (target: exact) |
| Noisy-neighbour impact | Other tenants' p95 while one tenant floods |
| Webhook delivery | Success rate and latency with a flaky receiver |
| Availability under load | Error rate at 2× expected peak |

## Common pitfalls
- Storing API keys in plain text. Hash them and show only a prefix.
- Per-instance in-memory rate limits that break once you scale out.
- Counting usage before the request succeeds, or twice on retries.
- Webhooks without signatures, retries or idempotency.
- Over-splitting: start with fewer services and justify each split.

## Open-source angle
- Release it as a self-hostable starter kit for serving any model as a multi-tenant API.
- Contribute rate-limiting or metering examples to the gateway project you used.
- Publish the load and abuse test suite.

## How to present it
- **CV:** "Built a multi-tenant AI API platform (gateway, identity, inference, jobs, metering) with Redis rate limiting and exact token metering; +X ms p95 overhead; a flooding tenant raised others' p95 by under Y%."

## References
- Stripe engineering blog posts on rate limiters and idempotency keys
- Envoy / Kong rate-limiting documentation; gRPC documentation
- Standard Webhooks specification
- Related: `mlops/ai-gateway-routing-caching`, `ai-microservices/event-driven-ai-pipeline`
