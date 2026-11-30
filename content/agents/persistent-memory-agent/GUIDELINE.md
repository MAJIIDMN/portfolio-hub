# Persistent Memory Agent

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 4 weeks

A personal assistant agent (for example a study assistant or a coding assistant) with **long-term memory**: it remembers user preferences, important facts and **lessons from earlier failures**, and uses them in later sessions. The focus is a memory architecture plus quantitative proof that memory improves results.

## Why it matters
- Memory is one of the biggest open problems for agents; large products are racing to add it.
- It touches system design (storage, retrieval, consolidation, forgetting), not just prompting.

## Skills demonstrated
Memory design (episodic, semantic, procedural), memory extraction and consolidation, retrieval scored by recency/importance/relevance, conflict and update handling, long-horizon evaluation.

## Scope
**MVP**
- Three kinds of memory:
  - **Semantic:** facts/preferences ("prefers explanations with code examples").
  - **Episodic:** summaries of past sessions.
  - **Procedural / failure memory:** "approach X failed for task Y because Z".
- Pipeline: after each session → extract candidate memories (LLM) → dedupe/merge/resolve conflicts → store (vector + metadata).
- Retrieve memories at the start of each turn (score = relevance + recency + importance).
- A UI to view, edit and delete memories (transparency and user control).

**Stretch**
- Memory decay/forgetting and periodic consolidation ("sleep").
- Compare against existing memory libraries (Mem0, Letta/MemGPT, LangMem).
- Evaluate on a long-term memory benchmark (LongMemEval, LoCoMo).

## Architecture
```
User message ─► retrieve memory (semantic+episodic+procedural) ─► LLM agent (+tools) ─► reply
                                                                        │
                                  end of session ─► extractor ─► reconciler (ADD/UPDATE/DELETE/NOOP) ─► memory store
```

## Tech stack
LLM API, Postgres + pgvector (or SQLite + sqlite-vec), Pydantic memory schemas, LangGraph (optional), FastAPI + a simple UI.

## Milestones
1. **Week 1:** Agent without memory + a multi-session evaluation scenario (scripted synthetic conversations).
2. **Week 2:** Semantic + episodic memory; extractor and reconciler.
3. **Week 3:** Procedural/failure memory; retrieval scoring; memory UI.
4. **Week 4:** Evaluation, comparison with Mem0/LangMem, case study.

## Evaluation
| Metric | Notes |
|---|---|
| Memory recall accuracy | Questions in session N about facts from session 1 |
| Update correctness | Changed facts ("changed jobs") are updated, not duplicated |
| Task success with vs without failure memory | On repeated tasks |
| Token overhead & latency | The cost of memory |
| Contamination rate | Wrong or irrelevant memories that get retrieved |

## Common pitfalls
- Storing everything makes retrieval noisy; filter by importance.
- Not handling conflicts (two contradictory facts both stored).
- Privacy: there must be a way to delete memories.

## Open-source angle
- Publish the multi-session evaluation scenarios as an open benchmark.
- Contribute comparison results, a bug fix or an adapter to Mem0, Letta or LangMem.
- Release the memory store as a small, swappable-backend library.

## How to present it
- **CV:** "Designed a 3-layer memory system for an agent; cross-session fact recall X% over 10 sessions, failure memory raised repeat-task success from Y% → Z%."

## References
- "Generative Agents" (Park et al., 2023), MemGPT (Packer et al., 2023)
- Mem0, Letta, LangMem documentation
- LongMemEval, LoCoMo benchmarks
