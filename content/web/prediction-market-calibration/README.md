# 📈 Prediction Markets vs LLM Forecasters

> How well-calibrated are prediction-market prices, and can a leakage-controlled LLM forecaster match them? Brier scores, reliability diagrams and an open dataset of resolved markets.

## Results
| Forecaster | Brier (7d) | Brier (1d) | ECE | Log loss |
|---|---|---|---|---|
| Base rate (baseline) | | | | |
| Market price | | | | |
| LLM forecaster | | | | |
| Market + LLM ensemble | | | | |

## Quickstart
```bash
uv sync
uv run python collect.py && uv run python score.py
uv run python forecast_llm.py --after-cutoff
```
