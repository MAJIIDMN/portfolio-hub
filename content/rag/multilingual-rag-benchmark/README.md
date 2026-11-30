# 🌍 Multilingual RAG Benchmark

> An open benchmark of embeddings, rerankers and BM25 for retrieval across languages, including informal, code-mixed and typo-ridden queries.

🤗 Dataset: `<hf-link>` · 📊 Leaderboard: `<space-link>`

## Leaderboard (nDCG@10)
| Model | EN | ES | HI | AR | SW | ID | Informal | Code-mixed | Avg | Latency |
|---|---|---|---|---|---|---|---|---|---|---|
| BM25 | | | | | | | | | | |
| multilingual-e5-large | | | | | | | | | | |
| bge-m3 | | | | | | | | | | |
| ... | | | | | | | | | | |

## Key findings
1. 
2. 
3. 

## Reproduce
```bash
uv sync && make data && make bench && make leaderboard
```

## Data licenses
- 

## Add a language
See [CONTRIBUTING.md](CONTRIBUTING.md).
