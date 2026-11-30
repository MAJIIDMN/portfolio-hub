# Real-Time Streaming Feature Platform

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / Data Engineer · **Estimate:** 4 weeks

Build a **real-time feature pipeline** from an event stream (clicks, transactions) for a model that must decide in milliseconds, such as **fraud detection at transaction time** or **session-based recommendation**. The focus is online vs offline feature consistency (**training–serving skew**), point-in-time correctness and end-to-end latency.

## Why it matters
- Many high-value models (fraud, ranking, pricing) need features that are fresh within seconds. This is among the hardest and least-mastered MLOps areas.
- It combines streaming data engineering with ML serving, a pairing sought for senior MLE roles.

## Skills demonstrated
Event streaming (Kafka/Redpanda), stream processing (windowed aggregation), online/offline feature stores, point-in-time joins, backfill, exactly-once vs at-least-once, latency budgets, skew testing.

## Scope
**MVP**
- A synthetic transaction event generator (or replay of **PaySim**/**IEEE-CIS** as a stream) into Redpanda/Kafka.
- A stream processor computing windowed features per entity: transaction count in the last 1 min/1 h, total amount, unique merchants, time since last transaction.
- Write features to an **online store** (Redis via a Feast push source) and an **offline store** (Parquet/DuckDB).
- Training uses a **point-in-time join** from the offline store; serving reads from the online store.
- A scoring API (FastAPI) with a latency budget (e.g. p95 < 50 ms for feature fetch + prediction).
- **Skew test:** compare online feature values at scoring time with values recomputed offline for the same events.

**Stretch**
- Backfill historical features with the same logic (one feature definition for batch & stream).
- Late/out-of-order events and watermarks; measure the effect on feature accuracy.
- Compare two stream processors (e.g. Bytewax vs Flink/Quix/RisingWave).
- Connect with `data-science-ml/fraud-anomaly-detection`.

## Architecture
```
Event generator ─► Redpanda/Kafka ─► Stream processor (window agg) ─┬─► Online store (Redis) ─► Scoring API ─► decision
                                                                     └─► Offline store (Parquet) ─► point-in-time join ─► training
                                    Skew checker: online features (logged) vs recomputed offline
```

## Tech stack
Redpanda or Kafka, Bytewax / Apache Flink (PyFlink) / Quix Streams / RisingWave, Feast (push source, Redis online store), DuckDB/Parquet, FastAPI, LightGBM, Prometheus/Grafana, Docker Compose.

## Milestones
1. **Week 1:** Stream + generator + simple windowed features into Redis.
2. **Week 2:** Feast online/offline + point-in-time training dataset + model.
3. **Week 3:** Scoring API + latency budget + load test.
4. **Week 4:** Skew test, late events, backfill, documentation.

## Evaluation
| Metric | Notes |
|---|---|
| Feature freshness | Time from event to feature availability online |
| Scoring latency p95 | Feature fetch + prediction |
| Throughput | Events/second processed |
| Skew rate | % of online features that differ from the offline computation |
| Skew impact on the model | AUC with online vs offline features |

## Common pitfalls
- Feature logic written twice (batch and stream) and diverging; this is exactly what must be prevented.
- Training with "future" features because of a join without point-in-time semantics.
- Ignoring late events.
- A non-idempotent consumer that double-counts events after a restart.

## Open-source angle
- Publish a reproducible demo stack and the skew-checker as a tool others can point at their own Feast setup.
- Contribute docs, examples or fixes to Feast, Bytewax or Redpanda connectors.
- Write up the lessons as a tutorial on training–serving skew.

## How to present it
- **CV:** "Built a real-time feature platform (Redpanda, Bytewax, Feast) for fraud scoring; feature freshness < 2 s, scoring p95 35 ms at 5k events/s, and online–offline skew < 0.1% verified automatically."

## References
- Feast documentation (push sources, point-in-time joins), Redpanda, Bytewax
- *Designing Data-Intensive Applications* (Kleppmann), stream processing chapter
- Uber Michelangelo, DoorDash/Airbnb engineering blogs on real-time features
