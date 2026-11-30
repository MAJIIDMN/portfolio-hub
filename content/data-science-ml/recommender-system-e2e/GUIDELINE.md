# End-to-End Recommender System

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / Data Scientist · **Estimate:** 4–5 weeks

An industry-style two-stage recommender: **candidate retrieval** (two-tower + ANN) → **ranking** (GBDT/neural with rich features) → re-ranking (diversity/business rules), served through an API with low latency, plus **offline evaluation** and a **simulated A/B test**.

## Why it matters
- Recommenders are the backbone of e-commerce, streaming and marketplaces. Multi-stage architecture is a very common ML system-design question.
- It combines modeling, data engineering and serving.

## Skills demonstrated
Implicit feedback, negative sampling, two-tower models, ANN (FAISS), learning-to-rank (LightGBM LambdaRank), ranking metrics, time-based splits, cold start, serving & caching, experiment design.

## Scope
**MVP**
- Dataset: **H&M Personalized Fashion** (Kaggle), **MovieLens-25M/32M**, or **RetailRocket**.
- Time-based split (train on the past, test on the following week).
- Baselines: popularity, item-item co-occurrence, ALS/matrix factorization (`implicit`).
- Retrieval: a two-tower model (PyTorch) with in-batch negatives → FAISS.
- Ranking: LightGBM LambdaRank with user, item, interaction and recency features.
- A FastAPI service: `/recommend?user_id=` with a target p95 < 100 ms (features in Redis).

**Stretch**
- Cold start (new items via content/text/image embeddings).
- Re-ranking for diversity / novelty; measure the trade-off.
- A/B test simulation (offline replay or a simulator) + power analysis.
- An LLM-based reranker / sequential recommender (SASRec) for comparison.

## Architecture
```
Offline: events ─► features ─► train two-tower ─► item embeddings ─► FAISS index
                            └─► train ranker (LambdaRank)
Online:  user_id ─► user tower ─► FAISS top-500 ─► ranker (features from Redis) ─► rerank ─► top-20
```

## Tech stack
PyTorch, FAISS, `implicit`, LightGBM, polars/DuckDB, Redis, FastAPI, MLflow, Locust (load test).

## Milestones
1. **Week 1:** EDA + split + baselines (popularity, ALS) + evaluation harness.
2. **Week 2:** Two-tower retrieval + FAISS; measure recall@500.
3. **Week 3:** Ranker + features; measure nDCG/MAP.
4. **Week 4:** Serving API + load test.
5. **Week 5:** Re-ranking/cold start, A/B simulation, documentation.

## Evaluation
| Metric | Notes |
|---|---|
| Recall@K (retrieval) | Candidate stage |
| nDCG@10, MAP@12, HitRate | Ranking stage |
| Coverage, diversity, novelty | Quality beyond accuracy |
| p95 latency, throughput | Serving |

## Common pitfalls
- A random split on temporal data causes leakage.
- Accuracy only; ignoring popularity bias.
- Evaluating ranking only on candidates that are "guaranteed" to contain the right item.

## Open-source angle
- Release the pipeline as a reproducible template with a one-command dataset download and eval.
- Contribute a model, fix or example to `implicit`, RecBole, TorchRec or Merlin.
- Publish your offline evaluation harness (time-based splits, standard metrics) as a package.

## How to present it
- **CV:** "Built a two-stage recommender (two-tower + LightGBM LambdaRank) on 30M interactions; MAP@12 +X% vs ALS; served via FastAPI + Redis at p95 Y ms."
- **Interview:** prepare the system-design diagram and an answer to "how do you handle cold start / feedback loops?"

## References
- YouTube DNN paper (Covington et al., 2016), "Sampling-bias-corrected neural modeling" (Yi et al., 2019)
- Eugene Yan: "System design for recommendations and search"
- Winning solutions of the H&M Kaggle competition
