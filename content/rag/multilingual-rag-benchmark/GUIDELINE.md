# Multilingual RAG Benchmark

**Level:** ⭐⭐ · **Role:** AI Engineer / Data Scientist · **Estimate:** 3–4 weeks

A systematic, open benchmark of RAG components (embedding models, rerankers, BM25) across **several languages**, including lower-resource ones, plus code-mixed and noisy queries. The output is a small leaderboard and practical recommendations, plus a demo RAG using the best configuration. Choose 5–8 languages that you can validate, for example English, Spanish, Hindi, Arabic, Swahili, Indonesian, and Vietnamese.

## Why it matters
- Most retrieval benchmarks are English-centric, yet products ship to global users.
- It shows applied research skills: experiment design, statistics and communication.
- It can become a dataset or leaderboard the community cites (publish it on Hugging Face).

## Skills demonstrated
Benchmark design, dataset creation, retrieval evaluation (nDCG, recall), significance testing, cost/latency analysis, dataset publishing.

## Scope
**MVP**
- Build a retrieval QA dataset of 300–1,000 (query, relevant document) pairs across 2–3 domains and your chosen languages (e.g. news, legal/regulatory text, product reviews, Wikipedia).
- Compare ≥6 embedding models: `multilingual-e5-*`, `bge-m3`, `paraphrase-multilingual-*`, language-specific models from HF, and 1–2 commercial embedding APIs.
- With and without a reranker; BM25 as a baseline with a language-appropriate tokenizer/stemmer.
- Query variants: formal, informal/slang, code-mixed, typos.

**Stretch**
- Fine-tune a small embedding model with contrastive learning (sentence-transformers) on synthetic data for a low-resource language; compare against larger models.
- Add more languages from community sources (MIRACL, Mr.TyDi, XQuAD, FLORES, NusaX, AfriQA, IndicXTREME).
- Submit results to MTEB/MMTEB or release the dataset on the HF Hub.

## Tech stack
`sentence-transformers`, `mteb`, `bm25s` with language-specific analyzers, Qdrant/FAISS, pandas, scipy (significance tests), Streamlit for the leaderboard.

## Data
- Wikipedia in your chosen languages, openly licensed news corpora, and existing multilingual datasets (MIRACL, Mr.TyDi, MLQA, XQuAD). Check each dataset's license.
- Queries: write by hand and generate with an LLM, then **validate manually**; create informal/typo variants in a controlled way.

## Milestones
1. **Week 1:** Design the dataset and annotation guideline; collect the corpus.
2. **Week 2:** Generate and validate queries; build splits.
3. **Week 3:** Run the benchmark across all models; significance tests.
4. **Week 4:** Leaderboard UI, demo RAG with the best model, dataset release, write-up.

## Evaluation
| Metric | Notes |
|---|---|
| nDCG@10, Recall@10, MRR | Per language, domain and query variant |
| Performance drop on informal/typo queries | Robustness |
| Encoding latency & model size | Practical for production |
| Cost per 1M tokens (API models) | Practical for production |
| Bootstrap confidence intervals | Are model differences significant? |

## Deliverables
- Dataset on the HF Hub with a dataset card
- Leaderboard (Streamlit / HF Space)
- Article: "Best embedding models for multilingual RAG (2026)"

## Common pitfalls
- Synthetic queries that mirror the document wording (high lexical overlap) make BM25 look too good.
- Not recording model versions, so results cannot be reproduced.
- Forgetting confidence intervals.
- Mixing languages in one score; always report per language.

## Open-source angle
- This project is **designed to be released**: dataset + leaderboard + evaluation code under open licenses.
- Add a new language contribution guide so others can extend it (and get credit).
- Upstream your results to MTEB or the model cards of the models you evaluated.

## How to present it
- **CV:** "Released an open multilingual retrieval benchmark (N queries, 6 languages) and evaluated M embedding models; found informal queries cut nDCG by up to X%; a fine-tuned 100M-parameter model matched 500M+ baselines."

## References
- MTEB / MMTEB leaderboard
- MIRACL, Mr.TyDi, XQuAD, FLORES, NusaX
- sentence-transformers documentation (training embeddings)
