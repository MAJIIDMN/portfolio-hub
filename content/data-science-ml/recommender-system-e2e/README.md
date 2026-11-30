# 🛒 Two-Stage Recommender System

> Two-tower retrieval + FAISS, LightGBM LambdaRank ranking, diversity re-ranking, served via FastAPI + Redis.

## Offline results (time-based split)
| Model | Recall@100 | nDCG@10 | MAP@12 | Coverage |
|---|---|---|---|---|
| Popularity | | | | |
| ALS | | | | |
| Two-tower | | | | |
| Two-tower + ranker | | | | |
| + Diversity rerank | | | | |

## Serving
| Metric | Value |
|---|---|
| p50 / p95 latency | |
| Throughput (req/s) | |

## Architecture
<!-- diagram -->

## Run
```bash
docker compose up -d && make data && make train && make serve
```
