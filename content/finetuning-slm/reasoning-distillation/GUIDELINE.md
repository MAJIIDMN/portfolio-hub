# Reasoning Distillation: Big Teacher → Small Student

**Level:** ⭐⭐⭐ · **Role:** ML Engineer · **Estimate:** 3–4 weeks

Use a large model (the teacher, such as a reasoning model via API or a large open-weight model) to generate **reasoning traces** on a specific task, filter them with a verifier, then SFT a small model (the student). The business question: **how much quality can be kept at 10–100× lower inference cost?**

## Why it matters
- Distillation is how companies cut LLM cost in production. The skill has direct cost impact.
- It shows synthetic data generation, quality filtering and cost–quality analysis.

## Skills demonstrated
Synthetic data generation, rejection sampling, data filtering & dedup, SFT with LoRA/full fine-tune, evaluation, Pareto cost-vs-accuracy analysis, serving.

## Scope
**MVP**
- A specific task with checkable answers, for example:
  - Support-ticket classification + rationale,
  - Math/logic problems,
  - Information extraction from legal text.
- Generate 2k–10k examples from the teacher (with reasoning), then **rejection sampling**: keep only those with correct answers.
- SFT the student (0.5B–3B) with and without reasoning traces.
- Compare: base student, SFT student (answer only), SFT student (reasoning), teacher.

**Stretch**
- Scaling curve: accuracy vs amount of distillation data (500, 1k, 2k, 5k, 10k).
- Combine with GRPO (see `grpo-verifiable-rewards`).
- Quantize the student (GGUF/AWQ) and measure the accuracy drop.

## Tech stack
Teacher via API or vLLM, Unsloth/TRL SFTTrainer, PEFT, vLLM for eval & serving, datasets (HF), W&B/MLflow. **Check the provider's terms of service** on using outputs to train models; prefer open-weight teachers with permissive licenses for anything you plan to release.

## Milestones
1. **Week 1:** Define the task, eval set and verifier; measure teacher and base student.
2. **Week 2:** Generate + filter distillation data; analyze data quality.
3. **Week 3:** SFT variants; eval; scaling curve.
4. **Week 4:** Quantization, serving demo, cost analysis, model card.

## Evaluation
| Metric | Notes |
|---|---|
| Task accuracy | Student vs teacher |
| Cost per 1k requests & latency | Teacher API vs self-hosted student |
| Cost vs accuracy Pareto chart | The project's key visual |
| Data quality | % passing the filter, dedup rate |

## Common pitfalls
- Not separating the eval set from teacher-generated data.
- Violating a provider's ToS on output usage; read it and cite it.
- Reasoning traces too long for a small student; consider summarizing traces.

## Open-source angle
- Use an open-weight teacher so the **distilled dataset and student can be released** under a clear license.
- Publish the dataset (with a dataset card) and the filtering pipeline.
- Contribute a recipe or fix to TRL/Unsloth, or add your student to relevant leaderboards.

## How to present it
- **CV:** "Distilled a reasoning model into Qwen 1.5B for ticket classification; retained 94% of teacher accuracy at 30× lower inference cost and 5× lower latency."

## References
- DeepSeek-R1 paper (distillation section), "Distilling Step-by-Step" (Hsieh et al., 2023)
- TRL SFTTrainer, Unsloth documentation
