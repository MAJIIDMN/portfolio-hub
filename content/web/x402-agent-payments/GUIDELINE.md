# Pay-per-Call APIs for AI Agents (x402)

**Level:** ⭐⭐ · **Role:** AI Engineer / Full-stack Engineer · **Estimate:** 2–3 weeks

Turn an API (for example your open-data MCP server) into a **pay-per-request service for AI agents** using **x402**, an open protocol that revives HTTP `402 Payment Required`: the server answers with a price, the agent pays in a stablecoin and retries, all inside the HTTP flow. Give the agent a **wallet with strict spending limits** and measure the whole loop. The key question: **can autonomous agents safely buy data and services per call, and what does it cost in latency and risk?**

## Why it matters
- Machine-to-machine payments are one of the fastest-growing intersections of AI and Web3: x402 has processed well over a hundred million transactions since its launch in 2025, mostly micropayments of cents or less.
- It joins three current threads: agent tool use, stablecoin payments and smart-account spending controls.
- It is a small, well-scoped project with a very clear demo.

## Skills demonstrated
HTTP protocol design, x402 server middleware and client handling, stablecoin transfers on an L2 testnet, facilitator/settlement flow, agent wallets with spending policies (session keys, per-call and daily caps), MCP tool integration, idempotency and replay protection, latency and cost analysis, abuse and risk analysis.

## Scope
**MVP**
- A paid API on a testnet: x402 middleware returns `402` with price terms; valid payment → data.
- An agent (any framework) that discovers the price, decides whether it is worth paying under a budget policy, pays, and retries.
- Agent wallet with **hard limits**: max per call, max per day, allow-listed recipients.
- Payment receipts logged and reconciled with served requests.
- **Baseline:** the same API with a classic API key and monthly billing (no per-call payment).

**Stretch**
- Wrap the paid API as an **MCP tool** so Claude/Cursor-style clients can use it with a budget.
- Compare per-request payments with a session/channel-style approach for high-volume calls.
- Dynamic pricing (price per query complexity) and a "price oracle" tool for the agent.
- Combine with `ai-microservices/ai-api-platform`: offer both API keys and x402 as payment options.

## Architecture
```
Agent (budget policy) ──GET /data──► Paid API ──402 + price──► Agent
      │                                                         │
      └── pay (stablecoin, testnet, scoped wallet) ──► facilitator / chain
      └── retry with payment proof ──► Paid API ──► verify ──► 200 + data
Receipts ─► reconciliation · MCP tool wrapper (stretch)
```

## Tech stack
The x402 open-source SDKs (TypeScript or Python), Express/FastAPI/Hono, an EVM L2 testnet and a test stablecoin, viem, a smart-account SDK for scoped agent wallets, an agent framework or Claude Agent SDK, MCP SDK, Postgres for receipts.

## Milestones
1. **Week 1:** Paid endpoint with x402, manual client, testnet payments, receipts.
2. **Week 2:** Agent with budget policy and scoped wallet; MCP wrapper.
3. **Week 3:** Abuse tests, latency/cost analysis, comparison with API keys, write-up.

## Evaluation
| Metric | Notes |
|---|---|
| Added latency per paid call | 402 round trip + settlement |
| Cost per call (fees vs price) | Can micropayments of a few cents work? |
| Budget policy violations | Target: 0 under adversarial prompts |
| Reconciliation accuracy | Payments vs served requests |
| Abuse resistance | Replay, double-spend attempts, prompt-injected "pay more" requests |

## Common pitfalls
- Letting the LLM decide how much to pay without hard, code-enforced limits.
- Prompt injection from API responses persuading the agent to pay an attacker. Allow-list recipients.
- Mainnet funds in a demo. Use testnets.
- Not handling retries idempotently, which charges twice.

## Open-source angle
- Publish the budgeted agent wallet policy module and the MCP wrapper.
- Contribute examples or fixes to the x402 SDKs.
- Write up the latency/cost analysis.

## How to present it
- **CV:** "Built a pay-per-call data API for AI agents with x402 on an L2 testnet; +X ms per paid call, zero budget violations across N adversarial tests, exposed as an MCP tool."

## References
- x402 protocol documentation and GitHub repositories
- HTTP 402 status code (RFC 9110)
- Related: `agents/mcp-server-open-data`, `web/smart-account-dapp`, `ai-microservices/ai-api-platform`
