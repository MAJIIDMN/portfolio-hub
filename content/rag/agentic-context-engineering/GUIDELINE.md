# Agentic Retrieval & Context Engineering

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 3–4 weeks

Retrieval in 2026 has moved from a fixed "retrieve top-k, then generate" pipeline to **agents that decide when, where and how to retrieve**, and to **context engineering**: deliberately deciding what enters the context window, in what form, and what gets dropped. Build both on the same corpus and measure the trade-off. The key question: **when does an agentic retriever beat a well-tuned classic RAG pipeline, and how many tokens does it cost to get there?**

## Why it matters
- "Agentic RAG" and "context engineering" are the dominant terms in 2026 job posts and engineering blogs, but most demos never compare against a strong baseline.
- Long-running agents fail more from bad context (stale, duplicated, too long) than from bad retrieval. Managing context explicitly is a core skill.
- Token cost is now a first-class metric. A frugal context that keeps accuracy is a selling point.

## Skills demonstrated
Agentic retrieval loops (query decomposition, multi-hop, tool routing across retrievers, self-check and re-retrieval), the four context-engineering moves (**write, select, compress, isolate**), context budgeting, retrieval as MCP tools, evaluation of intermediate steps, cost/latency analysis.

## Scope
**MVP**
- One corpus with multiple sources, e.g. Wikipedia subset + a docs site + a small SQL table, so routing matters.
- **Baseline:** a strong classic pipeline (hybrid BM25 + dense, reranker, fixed top-k). Reuse `rag/grounded-rag-abstention` if you built it.
- **Agentic retriever:** an agent with retrieval tools (`search_docs`, `search_web_snapshot`, `query_table`, `read_section`) that plans, retrieves over several hops, checks whether evidence is sufficient, and re-retrieves or abstains.
- **Context manager** in front of the model:
  - *Write:* a scratchpad / notes file outside the window.
  - *Select:* only the notes and chunks relevant to the current step.
  - *Compress:* summarize or prune old tool results when over budget.
  - *Isolate:* sub-agents with their own small windows for sub-questions.
- Eval on multi-hop sets (e.g. HotpotQA, MuSiQue, FRAMES) plus 50 questions on your own corpus.

**Stretch**
- Expose every retriever as an **MCP server** so any agent can use them.
- Ablate each context move (no compression, no isolation, ...).
- Adaptive retrieval: a cheap classifier decides "no retrieval / one shot / agentic" per query.
- Long-horizon test: a 50-step task where context rot shows up without management.

## Architecture
```
Query ─► Router (none / classic / agentic)
              │                    │
        Classic RAG          Agent loop ──► tools: docs · table · web snapshot (MCP)
                                   │
                          Context manager: write · select · compress · isolate
                                   │
                         Evidence check ─► answer + citations | re-retrieve | abstain
```

## Tech stack
LangGraph or Claude Agent SDK, MCP SDK, BM25 (`bm25s`) + dense embeddings + reranker, Qdrant/LanceDB, DuckDB, tiktoken-style token counting, Ragas/DeepEval, Langfuse.

## Milestones
1. **Week 1:** Corpus, eval sets, strong classic baseline with numbers.
2. **Week 2:** Agentic retriever with multi-hop and abstention.
3. **Week 3:** Context manager (four moves) + token budgeting.
4. **Week 4:** Ablations, router, report.

## Evaluation
| Metric | Notes |
|---|---|
| Answer accuracy / F1 | Per dataset, single-hop vs multi-hop |
| Faithfulness & citation precision | Is each claim supported? |
| Abstention quality | Correctly refusing unanswerable questions |
| Tokens per answer (input + output) | The cost of agentic retrieval |
| Latency p50/p95 and tool calls per query | Operations |
| Accuracy vs context budget curve | 4k / 16k / 64k token budgets |

## Common pitfalls
- A weak baseline that makes the agent look good. Tune the classic pipeline first.
- Ignoring cost: agentic retrieval can use 5–20× more tokens.
- Only scoring the final answer; log and inspect the retrieval steps.
- Compression that silently drops the one fact you needed. Measure it.

## Open-source angle
- Publish the retrievers as reusable MCP servers.
- Release the comparison harness and per-question traces.
- Contribute an agentic-retrieval or context-budget metric to Ragas or DeepEval.

## How to present it
- **CV:** "Compared classic vs agentic retrieval on multi-hop QA; agentic +X F1 on multi-hop at Y× tokens; context manager cut tokens by Z% with no accuracy loss."

## References
- Anthropic engineering blog: "Effective context engineering for AI agents"
- LangChain blog: "Context engineering for agents" (write/select/compress/isolate)
- Search-R1, Self-RAG and Adaptive-RAG papers
- Related: `rag/grounded-rag-abstention`, `finetuning-slm/rl-search-agent`
