# Time-Series Foundation Models vs Classical Forecasting

**Level:** ⭐⭐ · **Role:** Data Scientist · **Estimate:** 3 weeks

Benchmark **time-series foundation models** (zero-shot: Chronos, TimesFM, Moirai and others) against statistical baselines (seasonal naive, ETS, ARIMA) and ML (LightGBM with lag features) on real data, such as **retail sales**, **food/commodity prices** or **electricity consumption**. Add probabilistic forecasts and a business-decision analysis (inventory).

## Why it matters
- Forecasting is the most common DS job in industry. Foundation models for time series are a new trend that has rarely been evaluated honestly.
- It shows evaluation discipline (backtesting), not just `model.fit()`.

## Skills demonstrated
Rolling-origin backtesting, scale-free metrics (MASE, sMAPE, CRPS/WQL), probabilistic forecasting, lag/calendar feature engineering, hierarchical forecasting (stretch), translating results into business decisions.

## Scope
**MVP**
- Datasets: **M5** (Walmart), the **Monash Time Series Forecasting Archive**, public electricity/tourism datasets, or open commodity prices (FAO, World Bank).
- Models:
  - Baselines: seasonal naive, ETS, AutoARIMA (`statsforecast`)
  - ML: global LightGBM with lag features (`mlforecast`)
  - Zero-shot foundation: Chronos(-Bolt), TimesFM, Moirai
- Rolling-origin backtest (≥3 cutoffs) with a realistic horizon.
- Point + probabilistic metrics; analysis per segment (intermittent vs smooth series, short vs long).

**Stretch**
- Fine-tune a foundation model and compare against zero-shot.
- Covariates (public holidays, promotions).
- Inventory decision simulation: quantile forecast → safety stock → stockout vs overstock cost.
- Ensembles.

## Tech stack
Nixtla `statsforecast`, `mlforecast`, `utilsforecast`; `chronos-forecasting`, `timesfm`, `uni2ts` (Moirai); pandas/polars; plotly; MLflow.

## Milestones
1. **Week 1:** EDA, backtesting framework, statistical and LightGBM baselines.
2. **Week 2:** Zero-shot foundation models; probabilistic metrics; segment analysis.
3. **Week 3:** Business-decision simulation, dashboard, report.

## Evaluation
| Metric | Notes |
|---|---|
| MASE, sMAPE | Point accuracy, scale-free |
| WQL / CRPS, 80/95% interval coverage | Probabilistic quality |
| Inference time & hardware needs | Practicality |
| Simulated business cost | Real impact |

## Common pitfalls
- A single train/test split; use a rolling backtest.
- Data leakage (features from the future, normalizing with all the data).
- **Contamination:** foundation models may have been pre-trained on popular public datasets; disclose this and test on newer or private-style data.
- Reporting MAPE on series with zeros.

## Open-source angle
- Contribute a new dataset or model adapter to GIFT-Eval, `statsforecast` or `mlforecast`.
- Release your backtesting harness as a small library with a clean model interface.
- Publish the benchmark results table with exact versions so others can rerun it.

## How to present it
- **CV:** "Compared 7 forecasting models (statistical, LightGBM, Chronos, TimesFM) on N series with rolling backtests; zero-shot foundation models won X% MASE on short series, LightGBM on long series; the inventory simulation cut cost Y%."

## References
- Hyndman & Athanasopoulos, *Forecasting: Principles and Practice* (free online)
- Chronos (Amazon), TimesFM (Google), Moirai (Salesforce) papers
- GIFT-Eval benchmark, Nixtla documentation
