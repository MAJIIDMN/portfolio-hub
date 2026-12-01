# 💸 Pay-per-Call APIs for AI Agents (x402)

> A paid data API that AI agents use via HTTP 402 and testnet stablecoin micropayments, with hard, code-enforced spending limits.

## Results
| Billing model | Added latency | Cost/call | Budget violations | Reconciliation |
|---|---|---|---|---|
| API key + monthly billing | | | – | |
| x402 per call | | | | |

## Quickstart
```bash
pnpm install && cp .env.example .env   # testnet only
pnpm server & pnpm agent --budget 0.50
```
