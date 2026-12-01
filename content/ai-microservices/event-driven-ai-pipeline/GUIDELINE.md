# Event-Driven AI Document Pipeline (Microservices)

**Level:** ⭐⭐ · **Role:** ML Engineer / AI Engineer · **Estimate:** 3–4 weeks

Build an AI product as a set of **small, independently deployable services** that communicate through **events**: upload → OCR/parsing → LLM extraction → embedding/indexing → notification. Each service owns its data, scales on its own, and survives the failure of the others. The key question: **what do microservice patterns (events, outbox, idempotency, sagas) buy an AI pipeline, and what do they cost compared with a single well-built service?**

## Why it matters
- Most production AI runs inside a microservice landscape, not a notebook. Interviewers for AI/ML engineering roles increasingly ask system-design questions about it.
- AI steps are slow, expensive and flaky (rate limits, timeouts), so asynchronous, event-driven design matters more for AI than for typical CRUD services.
- It shows backend fundamentals that many AI portfolios lack.

## Skills demonstrated
Service decomposition (bounded contexts), event-driven architecture, message brokers, transactional outbox, idempotent consumers, retries with backoff and dead-letter queues, saga/compensation, schema evolution and contract testing, distributed tracing, per-service autoscaling (KEDA), Docker/Kubernetes.

## Scope
**MVP**
- 5 services, each with its own repo folder, Dockerfile, tests and database (where needed):
  1. **ingest-api**: accepts documents, stores them in object storage, emits `DocumentUploaded`.
  2. **parser**: OCR/layout parsing, emits `DocumentParsed`.
  3. **extractor**: LLM structured extraction to a JSON schema, emits `FieldsExtracted`.
  4. **indexer**: chunks + embeddings into a vector store, emits `DocumentIndexed`.
  5. **notifier**: webhooks/email when processing finishes or fails.
- Broker: Kafka/Redpanda or NATS JetStream; events defined with a schema (JSON Schema/Avro/Protobuf) in a shared registry.
- **Transactional outbox** in ingest-api; **idempotent consumers** everywhere (dedupe by event ID).
- Retries with exponential backoff, dead-letter topics, and a replay tool.
- OpenTelemetry tracing across services; one trace per document.
- Docker Compose for local; Kubernetes manifests for deployment.

**Stretch**
- **Monolith baseline:** the same pipeline as one service with a task queue, to compare complexity, latency and cost honestly.
- KEDA autoscaling of the extractor on consumer lag.
- Contract tests (Pact or schema-compatibility checks in CI) so a producer cannot break consumers.
- Chaos tests: kill a service mid-stream, inject LLM 429s, and show no document is lost or processed twice.
- A saga for re-processing with a new model version and compensating actions on failure.

## Architecture
```
Client ─► ingest-api ──(outbox)──► [broker: documents.*]
                                       │
              ┌────────────────────────┼─────────────────────────┐
           parser ──► DocumentParsed ──► extractor ──► FieldsExtracted ──► indexer
                                                              │                │
                                                         notifier ◄── DocumentIndexed
          dead-letter topics · schema registry · OpenTelemetry → Jaeger/Grafana
```

## Tech stack
Python (FastAPI) or Go for services, Redpanda/Kafka or NATS JetStream, PostgreSQL (outbox), MinIO/S3, Qdrant, Docling/Unstructured for parsing, an LLM API or vLLM for extraction, OpenTelemetry, Prometheus/Grafana, Docker Compose, Kubernetes + KEDA, Pact or schema registry checks.

## Milestones
1. **Week 1:** Service boundaries, event schemas, ingest-api + parser + broker, tracing.
2. **Week 2:** Extractor, indexer, notifier; outbox, idempotency, retries, DLQ.
3. **Week 3:** Kubernetes deploy, autoscaling, contract tests.
4. **Week 4:** Chaos tests, monolith comparison, architecture write-up (ADRs).

## Evaluation
| Metric | Notes |
|---|---|
| End-to-end latency p50/p95 | Upload → indexed |
| Throughput at saturation | Documents/minute, with and without autoscaling |
| Lost / duplicated documents under chaos | Target: 0 / 0 |
| Recovery time after a service crash | From crash to backlog drained |
| Extraction accuracy | Per field, so architecture work does not hide model quality |
| Complexity cost vs monolith | Services, LOC, deploy time, infra cost |

## Common pitfalls
- Splitting into too many services too early ("distributed monolith"). Justify each boundary in an ADR.
- Dual writes (DB + broker) without an outbox, which loses events.
- Non-idempotent consumers that double-charge LLM calls on redelivery.
- Shared databases between services.
- No end-to-end tracing, making failures impossible to debug.

## Open-source angle
- Publish it as a reference architecture template ("AI pipeline on events") with Compose and Helm.
- Contribute examples to the broker, Docling or OpenTelemetry docs.
- Release the chaos test suite.

## How to present it
- **CV:** "Designed a 5-service event-driven AI document pipeline (Redpanda, outbox, idempotent consumers, KEDA); zero lost or duplicated documents under chaos tests; autoscaling cut p95 latency X% at peak."
- **Blog post:** "Do AI pipelines need microservices? A measured comparison with a monolith."

## References
- Chris Richardson, *Microservices Patterns* (outbox, saga) and microservices.io
- Martin Fowler on microservices and the "monolith first" argument
- OpenTelemetry documentation; KEDA documentation
- Related: `multimodal-voice/document-extraction-pipeline` (the AI logic), `mlops/embedding-pipeline-ops`
