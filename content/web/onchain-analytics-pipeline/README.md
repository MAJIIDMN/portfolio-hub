# ⛓️ On-Chain Analytics Pipeline

> Index stablecoin transfers on L2s into analytics tables and answer real questions about payments, cross-chain flows and anomalies, with stated limits.

## Results
| Question | Finding | Method |
|---|---|---|
| Share of payment-like transfers | | |
| Cross-chain activity shift | | |
| Anomalies detected (precision) | | |

## Quickstart
```bash
uv sync && make ingest CHAIN=base TOKEN=usdc && dbt build && make dashboard
```
