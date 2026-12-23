# 🛒 Two-Stage Recommender System

> Two-tower retrieval + FAISS, LightGBM LambdaRank ranking, diversity re-ranking, served via FastAPI + Redis.

> **Built:** [recommender-system-e2e](https://github.com/MAJIIDMN/recommender-system-e2e) chains four retrievers, a LightGBM LambdaRank ranker and a genre cap on MovieLens 1M; on a time split it reaches an nDCG@10 of 0.262, against 0.237 for the best single method and 0.212 for popularity. The API answers with a p95 of 5.8 ms for one client on a laptop.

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
