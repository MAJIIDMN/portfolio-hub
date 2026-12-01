# RL-Trained Search Agent

**Level:** ⭐⭐⭐ · **Role:** ML Engineer · **Estimate:** 4 weeks

Package a search task as a reusable **RL environment** (dataset + tools + reward), then train a **small open model (0.5B–3B)** with reinforcement learning to decide when to search, what to query and when to answer. Compare it with prompting a much larger model. The key question: **can RL teach a small model to use a retrieval tool well enough to rival a big model at a fraction of the cost?**

## Why it matters
- In 2026, "RL environments" are the main currency of open post-training: the same package serves as an eval and as a training environment, and community hubs share thousands of them.
- Search-R1-style training showed that RL can teach small models multi-turn tool use, not just math.
- It combines agent engineering with real post-training, a rare pairing in portfolios.

## Skills demonstrated
RL environment design, verifiable and shaped rewards (answer correctness, format, step/efficiency penalties), GRPO-family training, multi-turn rollouts with tool calls, reward hacking detection, LoRA/QLoRA, evaluation on held-out QA sets, cost comparison.

## Scope
**MVP**
- **Environment:** questions from NQ/HotpotQA, a local search tool (BM25 or dense over a Wikipedia dump), and a reward = exact match/F1 of the final answer + a small format reward.
- Write it to an open environment spec (e.g. `verifiers`) so it can be evaluated and trained with existing trainers.
- **Baselines:** the small model with prompting only; the small model with naive "always retrieve top-3"; a large API/open model with the same tool.
- **Training:** GRPO (or a newer variant) with LoRA on a single GPU; log reward curves, search calls per question and answer length.
- Held-out evaluation on in-domain and out-of-domain QA.

**Stretch**
- Efficiency reward: penalize unnecessary searches; plot the accuracy–search-calls frontier.
- Process rewards on intermediate steps vs outcome-only rewards.
- Publish the environment to a public environments hub and the model to Hugging Face.
- Plug the trained model into `rag/agentic-context-engineering` as the retriever agent.

## Architecture
```
Environment (verifiers-style)
  dataset ─► prompt ─► policy (small model) ⇄ search tool (BM25/dense, local)
                              │
                         final answer ─► reward = EM/F1 + format − step penalty
                              │
                    GRPO trainer (LoRA) ◄── rollouts × G per question
```

## Tech stack
`verifiers` or another environment spec, TRL / prime-rl / veRL / Unsloth for GRPO, vLLM for rollouts, Qwen-family or SmolLM-family base models, `bm25s` or FAISS, Weights & Biases or Trackio, Hugging Face Hub.

## Milestones
1. **Week 1:** Environment + reward + baselines evaluated through the same harness.
2. **Week 2:** First GRPO run end to end on a small model; sanity checks for reward hacking.
3. **Week 3:** Tuning (group size, KL, rewards), efficiency reward, out-of-domain eval.
4. **Week 4:** Release environment + model + report.

## Evaluation
| Metric | Notes |
|---|---|
| EM / F1 in-domain and out-of-domain | vs prompting baselines and the big model |
| Search calls per question | Tool-use efficiency |
| Cost per 1k questions | Small trained model vs big model |
| Reward curve & variance across seeds | Training stability |
| Reward-hacking audit | Manual review of 50 high-reward rollouts |

## Common pitfalls
- Reward hacking (e.g. answers that game the F1 metric). Inspect rollouts, not only curves.
- Using web search during training: slow, costly and non-reproducible. Use a local index.
- One seed. RL results vary; report at least three.
- Data leakage between train and test questions.

## Open-source angle
- Publish the environment so anyone can evaluate or train on it.
- Release the trained LoRA/model with a model card and training logs.
- Contribute fixes or examples to the trainer or environment library you used.

## How to present it
- **CV:** "Built an RL environment for tool-using search and trained a 1.5B model with GRPO; +X EM over prompting, within Y points of a 70B model at Z× lower cost."

## References
- Search-R1: Training LLMs to reason and leverage search engines with RL
- DeepSeekMath / DeepSeek-R1 (GRPO)
- Prime Intellect `verifiers` and Environments Hub
- Related: `finetuning-slm/grpo-verifiable-rewards`, `rag/agentic-context-engineering`
