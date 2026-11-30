# 📈 Time-Series Foundation Models vs Classical Forecasting

> An honest benchmark of Chronos, TimesFM and Moirai against ETS/ARIMA/LightGBM with rolling backtests, plus the effect on inventory decisions.

## Results (N series, K cutoffs, horizon H)
| Model | MASE | sMAPE | WQL | 80% coverage | Time |
|---|---|---|---|---|---|
| Seasonal naive | | | | | |
| AutoETS | | | | | |
| LightGBM | | | | | |
| Chronos-Bolt (zero-shot) | | | | | |
| TimesFM (zero-shot) | | | | | |

### Per segment
| Segment | Best model | Notes |
|---|---|---|
| Short series | | |
| Intermittent | | |

## Business impact
| Strategy | Stockout + overstock cost |
|---|---|

## Reproduce
```bash
uv sync && make data && make backtest && make report
```
