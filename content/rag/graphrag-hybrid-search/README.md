# 🕸️ GraphRAG vs Hybrid RAG: When Is the Graph Worth It?

> An automatic knowledge graph from documents + hybrid search, evaluated per question type (single-hop, multi-hop, global) along with cost.

## Results
| Mode | Single-hop F1 | Multi-hop F1 | Global (judge) | Indexing cost | p95 latency |
|---|---|---|---|---|---|
| Hybrid (BM25+dense) | | | | | |
| Graph local | | | | | |
| Graph + community | | | | | |
| Router | | | | | |

## Architecture
<!-- diagram -->

## Quickstart
```bash
docker compose up -d neo4j qdrant
uv sync && make extract && make eval && make serve
```

## Key findings
- 

## Limitations
- 
