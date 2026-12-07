# 🏦 Tokenized Real-World Asset Fund Vault

> A testnet tokenized fund: allow-listed investors deposit a stablecoin for shares priced by a NAV oracle, with restricted transfers, a redemption queue and invariant-tested contracts. Mock assets only.

## Results
| Vault | Gas: deposit / transfer / redeem | Invariant violations | Static-analysis findings (open) |
|---|---|---|---|
| Plain ERC-4626 (baseline) | | | |
| Permissioned RWA vault | | | |

## Quickstart
```bash
forge test --match-path test/invariant/*     # contracts
pnpm install && pnpm dev                     # investor + admin UI (testnet)
```
