# Smart-Account dApp (Web3 UX)

**Level:** ⭐⭐⭐ · **Role:** Full-stack / Smart-Contract Engineer · **Estimate:** 4 weeks

Build a decentralized application whose users **never see seed phrases or gas**: they sign in with a **passkey**, get a **smart account** (ERC-4337, or an existing wallet upgraded with **EIP-7702**), and the app **sponsors gas** and uses **session keys** with spending limits. Ship the contracts with professional-grade tests and a security review. The key question: **how close can on-chain apps get to Web2 UX, and what security trade-offs does that create?**

## Why it matters
- Account abstraction (ERC-4337, EIP-7702 since Ethereum's Pectra upgrade) and passkeys are the biggest Web3 UX shift of 2025–2026; wallets are becoming "stablecoin-first" and seedless.
- Smart-contract work is judged on testing and security discipline, which this project puts front and centre.
- Session keys with limits are also how AI agents are safely given spending power (see `web/x402-agent-payments`).

## Skills demonstrated
Solidity, Foundry (unit, fuzz and invariant tests), ERC-4337 (bundlers, paymasters, UserOperations), EIP-7702 delegation, passkeys/WebAuthn signatures on-chain, session keys and permission scopes, frontend wallet integration (viem/wagmi), indexing events, static analysis (Slither), threat modelling, testnet deployment.

## Scope
**MVP**
- A simple but real use case on a **testnet**, e.g. a group expense-splitting app settling in a test stablecoin, or a membership/ticketing app.
- Contracts: the app contract + integration with an audited smart-account implementation (do not write your own account from scratch for production use).
- Passkey sign-in → smart account; gas sponsored by a paymaster with a per-user budget.
- Session keys: the app can perform specific actions up to a limit without prompting each time.
- Foundry tests: unit, fuzz and invariant tests; Slither in CI; coverage report.
- A web frontend (Next.js + viem/wagmi) and an event indexer for the UI.

**Stretch**
- Compare UX flows: classic EOA + browser wallet vs ERC-4337 smart account vs EIP-7702-upgraded EOA (steps, time, failures in a small user test).
- Account recovery (social/guardian) and its threat model.
- Deploy on two L2 testnets and compare cost and confirmation times.
- A written security review following an audit-report format.

## Architecture
```
User (passkey) ─► Web app (viem/wagmi) ─► UserOperation ─► Bundler ─► EntryPoint ─► Smart account ─► App contract
                                    │                          ▲
                                    └── paymaster (gas sponsor, budgets)
Session keys (scoped, limited) · Event indexer ─► UI · Foundry tests + Slither in CI
```

## Tech stack
Solidity, Foundry, OpenZeppelin, an audited smart-account SDK (e.g. from the ERC-4337 ecosystem), a bundler/paymaster provider or self-hosted bundler, viem/wagmi, Next.js, WebAuthn, an indexer (Ponder or The Graph), Slither, an Ethereum L2 testnet.

## Milestones
1. **Week 1:** Contracts + Foundry tests, threat model.
2. **Week 2:** Smart accounts with passkeys, paymaster, testnet deploy.
3. **Week 3:** Session keys, indexer, frontend.
4. **Week 4:** UX comparison, security review, write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Steps and time to first transaction | EOA vs smart account vs 7702 |
| Onboarding drop-off | In a small user test |
| Gas per action and sponsorship cost | Per user per month |
| Test quality | Coverage, fuzz/invariant runs, Slither findings resolved |
| Security review findings | By severity, all addressed |

## Common pitfalls
- Writing custom account or signature-verification code instead of using audited implementations.
- Session keys with overly broad permissions or no expiry.
- Unlimited gas sponsorship, which invites abuse.
- Deploying to mainnet with real funds for a portfolio project. Stay on testnets.
- Regulatory and terms considerations around stablecoins and payments: keep it a testnet demo.

## Open-source angle
- Publish contracts, tests and the security review.
- Contribute examples or docs to Foundry, viem or the account-abstraction SDK you used.

## How to present it
- **CV:** "Built a seedless dApp with passkeys, ERC-4337 smart accounts and sponsored gas; onboarding cut from X to Y steps; contracts covered by fuzz and invariant tests with zero open Slither high findings."

## References
- ERC-4337 and EIP-7702 specifications (eips.ethereum.org)
- Foundry Book; OpenZeppelin Contracts; viem documentation
- Related: `web/x402-agent-payments`, `web/onchain-analytics-pipeline`
