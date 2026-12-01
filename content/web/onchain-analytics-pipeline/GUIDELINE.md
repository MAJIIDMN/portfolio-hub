# On-Chain Analytics Pipeline

**Level:** ⭐⭐ · **Role:** Data Scientist / Data Engineer · **Estimate:** 3 weeks

Public blockchains are one of the largest open, real-time financial datasets. Build a pipeline that **indexes on-chain events** (e.g. stablecoin transfers or agent payments on an L2), models them into analytics tables, and answers real questions with sound methods: **who uses stablecoins for payments vs trading, how activity shifts across chains, and which flows look anomalous.** The key question: **what can rigorous data science say about on-chain activity beyond hype metrics?**

## Why it matters
- Stablecoin payments and agent micropayments are growing fast in 2026, and analysis of them is in demand from fintech, compliance and research teams.
- It exercises the whole DS/DE stack on genuinely open data: ingestion, modelling, entity heuristics, anomaly detection, dashboards.
- It links the Web3 projects in this category to a data-science story.

## Skills demonstrated
Blockchain data structures (blocks, logs, ABIs, token transfers), event indexing, dbt-style modelling, columnar analytics (DuckDB/ClickHouse), address clustering heuristics and their limits, time-series analysis, anomaly detection, dashboards, data-quality testing.

## Scope
**MVP**
- Ingest ERC-20 transfer events for 2–3 stablecoins on one or two L2s for a defined window (from an RPC node, an open indexer, or public datasets).
- Models: transfers, daily active addresses, transfer-size distributions, flows between labelled contract types (exchanges, bridges, payment protocols) using open labels.
- Questions with explicit methods: payment-like vs trading-like transfers (size, timing, counterpart heuristics), cross-chain migration over time.
- Data-quality tests and a public dashboard.

**Stretch**
- Anomaly detection on flows (sudden spikes, wash-like patterns) with evaluation on known incidents.
- Analyse x402-style micropayment activity specifically.
- Streaming ingestion for near-real-time updates.
- Compare your numbers with published industry reports and explain differences.

## Architecture
```
RPC node / open indexer / public dataset
        │
  ingestion (logs → parquet) ─► dbt models (DuckDB / ClickHouse) ─► tests
        │
  analyses: activity · flows · payment vs trading · anomalies ─► dashboard + report
```

## Tech stack
Python, `web3.py`/viem or an open indexer (e.g. cryo, Ponder), Parquet, DuckDB or ClickHouse, dbt, Great Expectations or dbt tests, Evidence/Streamlit/Superset, scikit-learn/statsmodels.

## Milestones
1. **Week 1:** Ingestion for one chain and one token; base models and tests.
2. **Week 2:** More tokens/chains, labels, core analyses.
3. **Week 3:** Anomalies or micropayments, dashboard, report.

## Evaluation
| Metric | Notes |
|---|---|
| Data completeness | Indexed vs on-chain totals for sampled blocks |
| Classification sanity | Manual review of 100 labelled transfers |
| Anomaly detection | Precision on known incidents |
| Reproducibility | Full rebuild from raw data in one command |

## Common pitfalls
- Treating addresses as people; clustering heuristics are uncertain. State the limits.
- Double counting bridged or wrapped tokens.
- Cherry-picked time windows.
- Making investment claims. Keep it descriptive and methodological.

## Open-source angle
- Publish the models and a cleaned dataset (where licences allow) on Hugging Face or Kaggle.
- Contribute labels or fixes to open label repositories and indexer tools.

## How to present it
- **CV:** "Built an on-chain analytics pipeline (N million stablecoin transfers, 2 L2s) with dbt + DuckDB; classified payment-like activity with documented heuristics and detected anomalies with X% precision on known incidents."

## References
- Ethereum JSON-RPC and ERC-20 specifications
- dbt and DuckDB documentation
- Industry reports on stablecoin and agent payments (use them as comparison, not ground truth)
- Related: `web/x402-agent-payments`, `data-science-ml/fraud-anomaly-detection`
