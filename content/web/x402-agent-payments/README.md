# 💸 Pay-per-Call APIs for AI Agents (x402)

> A paid data API that AI agents use via HTTP 402 and testnet stablecoin micropayments, with hard, code-enforced spending limits.

> **Built:** [mcp-open-data](https://github.com/MAJIIDMN/mcp-open-data) v0.2.0 charges $0.001 of testnet USDC per data call over x402, with a code-capped buyer wallet; [multi-agent-research-team](https://github.com/MAJIIDMN/multi-agent-research-team) researchers buy data through it.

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
