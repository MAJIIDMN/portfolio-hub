# 🔎 Grounded RAG: Knowing When Not to Answer

> A document Q&A assistant that cites a source for every claim and refuses to answer when the documents don't support it.

![demo](docs/images/demo.gif)

## Results (eval set: N questions, M unanswerable)
| Variant | Context recall@5 | Faithfulness | Correctness | Abstention F1 | Over-refusal | p95 latency |
|---|---|---|---|---|---|---|
| Dense only | | | | – | – | |
| + BM25 (RRF) | | | | – | – | |
| + Reranker | | | | – | – | |
| + Abstention | | | | | | |
| + Claim verification | | | | | | |

![coverage-accuracy](docs/images/coverage_accuracy.png)

## Quickstart
```bash
uv sync && cp .env.example .env
make ingest && make eval && make serve
```

## How it works
1. Hybrid retrieval (BM25 + dense) fused with RRF
2. Cross-encoder reranker
3. Abstention gate (threshold + LLM sufficiency check)
4. Structured answer + claim verification

## Limitations
- 

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Good first issues are labeled.
