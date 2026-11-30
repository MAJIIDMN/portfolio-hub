# GraphRAG + Hybrid Search

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 4–5 weeks

Build a knowledge graph (entities + relations) from a document corpus, then answer **multi-hop** and **global** questions ("what are the main themes?", "who is connected to whom?") by combining graph traversal, vector search and BM25. The key focus is a **quantitative comparison**: when is GraphRAG worth its cost?

## Why it matters
- GraphRAG is widely discussed but rarely measured. A project honest about the trade-offs is the most convincing kind.
- It shows information extraction, graph databases and retrieval working together.

## Skills demonstrated
LLM-based entity/relation extraction, entity resolution, graph DBs (Cypher), community detection, hybrid retrieval, cost analysis.

## Scope
**MVP**
- A 200–2,000 document corpus with many linked entities (news, Wikipedia subset, company filings, papers).
- LLM extraction of entities and relations (structured output) → Neo4j.
- Simple entity resolution (name normalization + embedding similarity).
- Three retrieval modes: (1) vector + BM25, (2) graph local search (entity → neighbors → source chunks), (3) combined.
- An eval set with 3 question types: single-hop, multi-hop, global/aggregation.

**Stretch**
- Community detection (Leiden) + community summaries for global questions (Microsoft GraphRAG style).
- Router: an LLM picks the retrieval mode per question type.
- Visualize the subgraph used to answer.

## Architecture
```
Docs ─► chunk ─► LLM extract (entity, relation) ─► entity resolution ─► Neo4j
     └─► embed ─► vector DB ; BM25 index
Query ─► router ─┬─► hybrid text retrieval
                 ├─► graph local (entity linking → k-hop → source chunks)
                 └─► community summaries (global)
        ─► fusion ─► LLM ─► answer + subgraph + citations
```

## Tech stack
Neo4j (or Kuzu for embedded), LangChain/LlamaIndex graph modules or your own implementation, `graspologic`/`igraph` (Leiden), Qdrant, `bm25s`, an LLM API, PyVis/Neo4j Bloom for visualization.

## Data
- A domain subset of Wikipedia (history, companies, public figures) or a set of open-access papers.
- Public multi-hop datasets for validation: **HotpotQA**, **2WikiMultiHopQA**, **MuSiQue**.

## Milestones
1. **Week 1:** Hybrid RAG baseline + eval on a HotpotQA/MuSiQue subset.
2. **Week 2:** Extraction → Neo4j pipeline; check extraction quality on 50 documents by hand.
3. **Week 3:** Graph local search + fusion; multi-hop eval.
4. **Week 4:** Community summaries for global questions; router.
5. **Week 5:** Cost analysis (indexing tokens), visualization, docs.

## Evaluation
| Metric | Notes |
|---|---|
| EM/F1 or LLM-judge correctness per question type | single-hop / multi-hop / global |
| Supporting-fact recall | Whether the right evidence is retrieved |
| Extraction precision (manual sample) | Graph quality |
| Indexing cost (tokens, $) & query latency | The main trade-off |

Key narrative: **"GraphRAG wins X points on multi-hop, but indexing costs Y× more; for single-hop it is no better."**

## Common pitfalls
- Duplicate entities ("IBM", "International Business Machines") wreck the graph; entity resolution matters.
- LLM extraction cost balloons: start with a small corpus and a cheap model for extraction.
- Claiming GraphRAG is better without per-question-type evaluation.

## Open-source angle
- Release the extracted graph and eval questions as a dataset.
- Compare against open implementations (microsoft/graphrag, LightRAG, HippoRAG) and file reproducible issues or fixes.
- Publish your entity-resolution step as a reusable module.

## How to present it
- **CV:** "Compared GraphRAG vs hybrid RAG on N multi-hop questions; GraphRAG +X F1 on multi-hop at Y× indexing cost; built a router that picks the strategy and cut cost Z%."

## References
- Microsoft GraphRAG paper "From Local to Global" (Edge et al., 2024) and the `microsoft/graphrag` repo
- LightRAG, HippoRAG (lighter alternatives)
- Neo4j GraphRAG documentation
