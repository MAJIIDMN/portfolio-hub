# RL Fine-Tuning with GRPO on Verifiable Rewards

**Level:** ⭐⭐⭐ · **Role:** ML Engineer · **Estimate:** 4–5 weeks

Train a small model (0.5B–3B) with **reinforcement learning (GRPO)** using rewards that can be verified automatically, such as correct math answers, SQL whose execution result matches, or JSON that validates against a schema. Show improvement over the base model and SFT, and analyze behavior (reward hacking, reasoning length).

## Why it matters
- RL with verifiable rewards (RLVR) is behind modern reasoning models; understanding it is a strong signal for MLE/research-engineer roles.
- It fits on a single GPU (Colab/Kaggle/rented GPU) thanks to Unsloth/TRL.

## Skills demonstrated
RL for LLMs (GRPO/PPO concepts), reward design, PEFT (LoRA), training stability, controlled experiments, held-out evaluation, reward-hacking analysis.

## Scope
**MVP**
- Pick one task with a clear verifier:
  - Math: GSM8K (or a translated math set in another language, validated).
  - Text-to-SQL: a Spider/BIRD subset with SQLite; reward = execution match.
  - Structured extraction: reward = valid JSON + correct fields.
- Base model: Qwen2.5/Qwen3 0.5B–1.5B Instruct (or a newer small model).
- Reward: correctness + format (e.g. `<think>`/`<answer>` tags), weighted.
- GRPO training (TRL `GRPOTrainer` / Unsloth) with LoRA; log to W&B.
- Compare: base, SFT (on the same data) and GRPO.

**Stretch**
- Reward ablations (no format reward, length penalty).
- Reward-hacking analysis: outputs that "game" the verifier.
- Curves: accuracy vs training steps, response length vs steps.
- Release the model + model card on the HF Hub.

## Tech stack
TRL (`GRPOTrainer`), Unsloth, PEFT, vLLM (fast rollout generation & eval), W&B/MLflow, `lm-eval-harness` or your own eval scripts. Hardware: 1× 16–24GB GPU (Colab Pro, Kaggle, RunPod, Lambda).

## Milestones
1. **Week 1:** Evaluate the base model + verifier pipeline; make sure the reward function is correct (unit test it!).
2. **Week 2:** SFT baseline.
3. **Week 3:** First GRPO run; stabilize (learning rate, generations per prompt, KL).
4. **Week 4:** Ablations + reward-hacking analysis.
5. **Week 5:** Release the model, model card, blog post.

## Evaluation
| Metric | Notes |
|---|---|
| Held-out accuracy (pass@1) | Base vs SFT vs GRPO |
| pass@k | Does RL narrow or widen capability? |
| Mean response length | Reasoning behavior |
| Generalization | Test on another dataset in the same domain |
| Training cost (GPU-hours, $) | Practicality |

## Common pitfalls
- A bug in the reward function so the model learns the wrong thing; **unit test the verifier**.
- Eval data contamination in training data.
- A single seed; run 2–3 seeds if resources allow, or state the limitation.
- Claiming "reasoning emerged" without careful qualitative analysis.

## Open-source angle
- Release the reward functions/verifiers as a small reusable package.
- Contribute a working recipe, bug fix or doc improvement to TRL, Unsloth or open-r1.
- Publish training logs and config so others can reproduce your run.

## How to present it
- **CV:** "Trained Qwen 1.5B with GRPO (LoRA, 1 GPU, ~N hours) on text-to-SQL with execution rewards; execution accuracy rose from X% (base) / Y% (SFT) to Z%; documented 2 reward-hacking patterns."

## References
- DeepSeekMath (GRPO) and DeepSeek-R1 papers
- TRL GRPOTrainer docs, Unsloth RL notebooks
- Hugging Face open-r1 blog posts
