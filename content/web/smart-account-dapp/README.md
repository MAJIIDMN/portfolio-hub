# 🔐 Smart-Account dApp

> A seedless, gasless dApp on testnet: passkey sign-in, ERC-4337 / EIP-7702 smart accounts, sponsored gas and scoped session keys, with fuzz-tested contracts.

## Results
| Flow | Steps to first tx | Time | Drop-off | Gas cost to app |
|---|---|---|---|---|
| EOA + browser wallet | | | | – |
| ERC-4337 smart account | | | | |
| EIP-7702 upgraded EOA | | | | |

## Quickstart
```bash
forge test -vv
pnpm install && cp .env.example .env && pnpm dev
```
