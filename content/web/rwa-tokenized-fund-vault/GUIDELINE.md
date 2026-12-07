# Tokenized Real-World Asset Fund Vault

**Level:** ⭐⭐⭐ · **Role:** Full-stack Engineer · **Estimate:** 4 weeks

Build the smart-contract and web stack for a **tokenized fund**, modelled on tokenized Treasury products: investors who pass KYC deposit a stablecoin, receive fund shares, the share price follows a **NAV oracle**, and redemptions go through a queue that settles off-chain. Transfers are restricted to allow-listed wallets. Everything runs on a testnet with mock assets. The key question: **can you build compliant, permissioned token logic that stays correct under every edge case, and prove it with tests?**

## Why it matters
- Tokenized real-world assets grew from about $25B to $41B in 2026, holders grew roughly ninefold, and tokenized US Treasuries are the largest category (RWA.xyz, DWF Labs, ByteTree).
- Banks and asset managers are hiring for exactly this: permissioned tokens, oracles, redemption flows and audits.
- It is a strong counterweight to speculative crypto projects: real finance rules, real invariants.

## Skills demonstrated
ERC-4626 vaults, permissioned tokens (ERC-3643-style identity and compliance checks), role-based access control, NAV oracles and staleness checks, async deposit and redemption flows (ERC-7540-style), pausing and upgrade patterns, Foundry fuzz and invariant testing, Slither or similar static analysis, an investor and admin web UI.

## Scope
**MVP**
- Vault contract: deposit mock USDC, mint shares at oracle NAV; restricted transfers between allow-listed wallets only.
- Admin roles: NAV updater, compliance officer (allow-list), pauser; separated and tested.
- Redemption request queue with settlement by an operator after an off-chain step.
- Oracle safety: reject stale or out-of-band NAV updates.
- Invariant tests (total shares × NAV ≈ assets, no transfer to non-allow-listed wallets, no share inflation).
- **Baseline:** a plain, permissionless ERC-4626 vault, to show what the compliance layer changes and costs.

**Stretch**
- Cross-chain shares with a canonical bridge or CCIP-style messaging, with supply invariants across chains.
- Use fund shares as collateral in a minimal lending pool; handle NAV drops and liquidations.
- Daily NAV published with a signed attestation; dashboard of holdings and yield.
- External-style audit report written by you, with findings and fixes.

## Architecture
```
Investor UI ─► KYC mock ─► allow-list (compliance role)
     │
     └─ deposit USDC ─► Vault (ERC-4626 + transfer restrictions) ─► shares
NAV oracle (signed updates, staleness checks) ─► share price
Redeem request ─► queue ─► operator settles off-chain ─► USDC returned
Admin UI: roles, pause, NAV, allow-list · Indexer ─► dashboard
```

## Tech stack
Solidity, Foundry, OpenZeppelin contracts, an EVM L2 testnet, viem and wagmi, Next.js for investor and admin UIs, Ponder or a subgraph for indexing, Slither, a mock KYC service.

## Milestones
1. **Week 1:** Vault, mock USDC, allow-listed transfers, roles; unit tests.
2. **Week 2:** NAV oracle with safety checks; redemption queue; invariant tests.
3. **Week 3:** Investor and admin UIs; indexer and dashboard.
4. **Week 4:** Static analysis, self-audit report, gas comparison with the baseline, write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Invariants holding under fuzzing | Runs and depth; zero violations |
| Static-analysis findings | Before and after fixes |
| Gas per deposit / transfer / redeem | Permissioned vs plain vault |
| Oracle failure handling | Stale, zero and spiked NAV rejected |
| Role separation tests | No single key can mint, set NAV and allow-list |

## Common pitfalls
- Rounding errors that let early depositors inflate share value (the ERC-4626 inflation attack).
- One admin key that can do everything; separate roles and document a multisig.
- Trusting the NAV feed blindly; no staleness or bounds checks.
- Presenting it as a real financial product. Mark it clearly as a testnet demo with mock assets, and do not imitate a real fund's name or branding.

## Open-source angle
- Publish contracts, invariant suite and the self-audit report as a teaching reference.
- Contribute tests or docs to OpenZeppelin or Foundry examples.
- Write up the compliance-cost comparison.

## How to present it
- **CV:** "Built a permissioned tokenized-fund vault (ERC-4626 + transfer restrictions + NAV oracle) with N invariant tests and zero violations over M fuzz runs; compliance checks added X gas per transfer."

## References
- RWA.xyz tokenized asset data; DWF Labs 2026 review
- EIP-4626 (tokenized vaults), ERC-7540 (asynchronous vaults), ERC-3643 (permissioned tokens)
- Related: `web/smart-account-dapp`, `web/onchain-analytics-pipeline`
