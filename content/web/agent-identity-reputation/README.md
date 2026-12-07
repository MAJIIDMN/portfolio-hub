# 🪪 On-chain Identity and Reputation for AI Agents (ERC-8004)

> A testnet agent marketplace where service agents have ERC-8004 identities, reviews require a real x402 payment, and buyer agents choose by reputation, stress-tested with sybil and fake-review attacks.

> **Built:** [agent-economy](https://github.com/MAJIIDMN/agent-economy): receipt-gated ERC-8004 feedback, a sybil-attack simulation, and a live run on Base Sepolia (agent #11147).

## Results
| Buyer policy | Jobs to good providers | Cost/job | Attack cost to reach top-3 |
|---|---|---|---|
| Random (baseline) | | | – |
| Cheapest | | | – |
| Reputation-weighted | | | |

## Quickstart
```bash
forge test                                   # contracts
pnpm install && cp .env.example .env         # testnet only
pnpm sim --agents 10 --sybils 20 --jobs 1000
```
