# On-chain Identity and Reputation for AI Agents (ERC-8004)

**Level:** ⭐⭐⭐ · **Role:** AI Engineer / Full-stack Engineer · **Estimate:** 3–4 weeks

When agents buy services from other agents, **who do they trust?** Build a small agent marketplace on a testnet where service agents register an **ERC-8004 identity**, buyers leave **feedback tied to real paid jobs** (x402 receipts), and a buyer agent chooses providers using that reputation. Then attack it with fake agents and fake reviews. The key question: **does on-chain reputation actually help agents pick good providers, and how cheaply can it be gamed?**

## Why it matters
- ERC-8004 went live on Ethereum mainnet on 29 January 2026 and is the first widely adopted on-chain standard for agent identity, with identity, reputation and validation registries.
- Agent payments are growing fast: x402 went from about 58,000 transactions in Q3 2025 to more than 138 million by Q3 2026 (Chainalysis). Identity and trust are the missing layer.
- Reputation systems are a classic adversarial problem, so the work shows security thinking, not just contract code.

## Skills demonstrated
Solidity and Foundry (fuzz and invariant tests), ERC-721-based identity registries, agent cards and metadata resolution, linking payments to feedback, reputation scoring and sybil resistance, agent decision policies, adversarial simulation, indexing events (Ponder or a subgraph), threat modelling.

## Scope
**MVP**
- Deploy (or use existing testnet deployments of) ERC-8004 identity and reputation registries.
- 5–10 service agents (for example summarization or data lookup) with registered identities and agent cards; some are deliberately low quality.
- Paid jobs over x402; feedback is accepted only with a matching payment receipt.
- A buyer agent with three selection policies: random, cheapest, reputation-weighted.
- **Baseline:** the same market with no identity layer (random or cheapest choice).

**Stretch**
- Sybil attack: one operator spins up many identities with self-paid fake jobs; measure the cost to reach the top rank.
- Validation registry: a third party re-runs a sample of jobs and posts a verdict (or a zkML proof, see `web/zkml-verifiable-inference`).
- Time decay and stake-weighted reputation; compare robustness.
- Index everything into a public dashboard.

## Architecture
```
Service agents ─register─► Identity registry (ERC-721 + agent card URI)
Buyer agent ─discover─► indexer ─► candidate list + reputation
     │
     └─ pay via x402 ─► service agent ─► result
     └─ feedback (with receipt) ─► Reputation registry
Attackers: sybil identities, self-dealing, review bombing ─► same contracts
Simulation runner ─► buyer outcome quality, attack cost
```

## Tech stack
Solidity, Foundry, viem, an EVM L2 testnet with a test stablecoin, x402 SDKs, an agent framework or Claude Agent SDK, Ponder or The Graph for indexing, Postgres, Python for the simulation and analysis.

## Milestones
1. **Week 1:** Registries on testnet, service agents registered, agent cards resolvable.
2. **Week 2:** x402 payments, receipt-gated feedback, buyer agent with three policies.
3. **Week 3:** Sybil and review-bombing simulations, scoring variants.
4. **Week 4:** Dashboard, security notes, write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Buyer outcome quality | Share of jobs routed to good providers, per policy |
| Cost of attack | Testnet-equivalent cost for a sybil to reach top-k |
| Fake-feedback acceptance | Feedback without valid receipts (target: 0) |
| Gas per registration / feedback | On the chosen L2 |
| Contract test coverage | Fuzz and invariant tests on registries and gating |

## Common pitfalls
- Feedback that anyone can post with no link to a real paid job: trivial to fake.
- Treating an on-chain identity as proof of good behaviour; identity is not quality.
- Reputation scores the agent can be talked out of via prompt injection in agent cards. Parse metadata defensively.
- Mainnet funds in a demo. Use testnets.

## Open-source angle
- Publish the market simulator and attack scenarios so others can test scoring rules.
- Contribute examples or tests to ERC-8004 reference implementations.
- Write up the attack-cost results.

## How to present it
- **CV:** "Built an agent marketplace with ERC-8004 identities and x402 receipt-gated reviews; reputation-weighted buyers picked good providers X% vs Y% for cheapest-first, and a sybil needed Z paid jobs to reach the top 3."

## References
- ERC-8004: Trustless Agents (Ethereum Improvement Proposals)
- "Web3 × AI Agents: Landscape, Integrations, and Foundational Challenges" (arXiv 2508.02773)
- Chainalysis 2026 Geography of Crypto Report (agentic commerce)
- Related: `web/x402-agent-payments`, `web/smart-account-dapp`, `agents/a2a-agent-network`
