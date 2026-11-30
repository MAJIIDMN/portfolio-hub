# Embedding Pipeline & Vector Index Operations

**Level:** ⭐⭐ · **Role:** ML Engineer / AI Engineer · **Estimate:** 3 weeks

Operate a RAG system like production: an **incremental ingest pipeline** (only new/changed documents are re-embedded), **deletion** of documents from the index, **zero-downtime re-indexing** (blue-green with aliases), and **migration to a new embedding model** validated by evaluation before traffic moves. Use the corpus from your own RAG project.

## Why it matters
- RAG demos stop at "index once". In production, documents change daily and embedding models get replaced. This operational part consumes much of a team's time.
- The topic is practical, rarely covered, and easy to tie to your existing RAG projects.

## Skills demonstrated
Change detection / content hashing, pipeline orchestration, idempotency, index versioning, blue-green deployment, embedding cost control, migration evaluation, retrieval-quality monitoring.

## Scope
**MVP**
- A changing document source: a folder/bucket of documents, or simulated daily changes (add, modify, delete).
- A pipeline (Prefect/Dagster/Airflow):
  1. Detect changes with content hashes per document and per chunk
  2. Chunk + embed only what changed (batching, retries, rate limits)
  3. Upsert/delete in the vector DB with version metadata
- An index registry: each index has a version (embedding model, chunking parameters, date).
- **Blue-green re-index:** build a new collection in the background, run retrieval eval, then switch the alias if it passes; rollback = switch the alias back.
- Automatic retrieval eval (recall@k on an eval set) as a gate before switching.

**Stretch**
- Embedding-model migration (e.g. from an old model to `bge-m3`) comparing quality and cost.
- Embedding quantization (binary/int8) to save memory; measure the recall impact.
- Monitoring: detect "orphan" documents (deleted at the source but still in the index) and query-distribution drift.

## Architecture
```
Document source ─► change detector (hash) ─► chunk ─► embed (batch, retry) ─► upsert/delete
                                                                              │
                         Vector DB: collection docs_v1 ◄── alias "docs" (active)
                                    collection docs_v2 (rebuilt) ─► eval gate ─► switch alias
```

## Tech stack
Prefect/Dagster, Qdrant (collection aliases) or pgvector/Weaviate, sentence-transformers or an embedding API, Postgres (registry & hash state), MinIO/S3 (document source), pytest, Grafana.

## Milestones
1. **Week 1:** Incremental pipeline + idempotency + deletion.
2. **Week 2:** Index registry + blue-green alias + eval gate.
3. **Week 3:** Embedding-model migration, cost analysis, monitoring, documentation.

## Evaluation
| Metric | Notes |
|---|---|
| Daily re-embedding cost & time | Incremental vs full re-index |
| Index consistency | Documents in index = documents in source (0 orphans, 0 missing) |
| Downtime during re-index | Target 0 |
| Recall@k before/after model migration | Quality gate |
| Index memory | float32 vs int8/binary |

## Common pitfalls
- Upserts without deterministic IDs cause duplicate chunks.
- Forgetting to delete old chunks when a document changes.
- Mixing vectors from two different embedding models in one collection.
- Switching to a new index without eval.

## Open-source angle
- Release it as a reusable library/CLI (`embedding-ops`) with adapters for several vector DBs; contributors add more.
- Contribute docs, examples or fixes to Qdrant, pgvector or Dagster.
- Publish the migration eval methodology as a tutorial.

## How to present it
- **CV:** "Built an incremental embedding pipeline with blue-green re-indexing (Qdrant aliases); daily embedding cost down 94% vs full re-index, zero-downtime embedding-model migration with recall@5 +7 points validated by an eval gate."

## References
- Qdrant docs (collection aliases, quantization), pgvector
- Prefect/Dagster documentation (incremental assets)
- Blue-green deployment (Martin Fowler)
