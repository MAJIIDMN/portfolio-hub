# 📨 Event-Driven AI Document Pipeline

> Five independently deployable services (ingest, parse, extract, index, notify) connected by events, with an outbox, idempotent consumers, dead-letter queues and end-to-end tracing.

## Results
| Setup | p95 latency | Docs/min | Lost / duplicated under chaos | Recovery time | Infra cost/day |
|---|---|---|---|---|---|
| Monolith + task queue | | | | | |
| Microservices | | | | | |
| Microservices + KEDA | | | | | |

## Quickstart
```bash
docker compose up --build
curl -F file=@samples/invoice.pdf localhost:8000/documents
open http://localhost:16686   # Jaeger trace
```
