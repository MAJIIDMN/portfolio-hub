# Prediction Markets vs LLM Forecasters: A Calibration Study

**Level:** ⭐⭐ · **Role:** Data Scientist / AI Engineer · **Estimate:** 3 weeks

Prediction markets now trade well over $100B a month. Collect **resolved markets** from public sources (on-chain Polymarket data and public APIs), measure **how well-calibrated market prices are**, and compare them with **LLM forecasters** that only see information available before each market closed. The key question: **when are crowds with money better forecasters than AI, and where do both fail?**

## Why it matters
- Prediction markets boomed in 2026: about $146B of 30-day volume across Kalshi and Polymarket in late 2026 (Castle Labs).
- "Can LLMs forecast?" is an active research question, and leakage (the model already knows the answer) ruins most naive studies, so a careful study stands out.
- It is a clean data-science project on a public, labelled, timestamped dataset.

## Skills demonstrated
On-chain and API data collection, data cleaning and deduplication, proper scoring rules (Brier, log loss), calibration curves and reliability diagrams, liquidity and time-to-resolution stratification, leakage control for LLMs (knowledge cutoffs, retrieval restricted by date), bootstrap confidence intervals, clear reporting of limits.

## Scope
**MVP**
- A dataset of 2,000+ resolved binary markets with price histories, categories, volume and resolution.
- Market calibration: Brier score and reliability diagram at fixed horizons (for example 7 days and 1 day before close), stratified by liquidity and category.
- LLM forecaster on markets that resolved **after** the model's knowledge cutoff only, given the question and date-filtered news.
- **Baselines:** always 50%, base rate per category, and the market price itself.

**Stretch**
- Ensemble (market + LLM) and test whether it beats both.
- Analyse known failure modes: thin markets, long-shot bias, last-minute swings.
- Publish the cleaned dataset on Hugging Face with a dataset card.
- A simple dashboard that updates as new markets resolve.

## Architecture
```
Sources: on-chain market data (Polymarket) + public APIs ─► raw store
      ─► clean / dedupe / resolve labels ─► market table (DuckDB / Parquet)
Market prices at horizons ─► scoring (Brier, log loss, calibration)
LLM forecaster (post-cutoff markets, date-filtered retrieval) ─► same scoring
Analysis notebook + report + HF dataset
```

## Tech stack
Python, Polars or pandas, DuckDB, Dune or a subgraph for on-chain data, public market APIs, an LLM API with a known cutoff, a date-filtered news search, scikit-learn for calibration plots, Hugging Face Datasets.

## Milestones
1. **Week 1:** Data collection and cleaning; resolution labels; dataset card.
2. **Week 2:** Market calibration analysis with stratification and confidence intervals.
3. **Week 3:** LLM forecaster with leakage controls; comparison; write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Brier score / log loss | Market, LLM, ensemble, baselines; with bootstrap CIs |
| Calibration error (ECE) | Reliability diagrams per horizon |
| Results by liquidity and category | Where markets or LLMs win |
| Leakage checks | Only post-cutoff markets; retrieval restricted to before close |

## Common pitfalls
- Leakage: testing an LLM on events it already read about in training data.
- Comparing prices taken at different times to the LLM's forecast.
- Ignoring thin markets where one trader moves the price.
- Presenting results as trading advice. This is a measurement study; do not trade with real money as part of the project.
- Breaking the terms of a data source. Check the API terms before scraping or redistributing.

## Open-source angle
- Publish the cleaned dataset and scoring code.
- Contribute the leakage-safe evaluation setup to an open forecasting benchmark.
- Write up findings with clear limits.

## How to present it
- **CV:** "Built a dataset of N resolved prediction markets and showed market prices had Brier X vs Y for a leakage-controlled LLM forecaster; the ensemble improved Brier by Z% on low-liquidity markets."

## References
- Castle Labs, prediction market volume data (Dec 2026)
- Brier (1950), "Verification of forecasts expressed in terms of probability"
- Related: `web/onchain-analytics-pipeline`, `evals-llmops/calibrated-llm-judge`, `data-science-ml/timeseries-foundation-forecasting`
