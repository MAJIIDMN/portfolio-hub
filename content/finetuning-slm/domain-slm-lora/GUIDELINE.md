# Domain-Specific SLM with LoRA + Quantization + vLLM

**Level:** ⭐⭐ · **Role:** ML Engineer / AI Engineer · **Estimate:** 3–4 weeks

Fine-tune a small language model for a specific domain (for example **e-commerce customer support**, **basic legal Q&A over public statutes**, or a **non-diagnostic health information assistant**) using LoRA/QLoRA, then quantize it and serve it with vLLM as an OpenAI-compatible API. Compare against prompting a large model and against RAG. You can choose English or another language you can evaluate well.

## Why it matters
- Many companies want their own model (data privacy, cost, latency). The full cycle **data → train → eval → quantize → serve** is a core MLE skill.
- "When should you fine-tune vs RAG vs prompt?" is a common interview question; this project answers it with data.

## Skills demonstrated
Instruction-dataset curation, chat templates, LoRA/QLoRA, hyperparameter tuning, domain + general evaluation (check catastrophic forgetting), quantization (AWQ/GPTQ/GGUF), vLLM serving, load testing.

## Scope
**MVP**
- An instruction dataset of 2k–10k examples: public data plus synthetic (LLM-generated, sampled and validated by hand). Ensure **no real personal data**.
- Base model: a small Qwen/Llama/Gemma (1B–8B) that handles your target language well.
- QLoRA via Unsloth/TRL; 2–3 hyperparameter variants.
- Evaluation:
  - Domain: a 200-item eval set (calibrated LLM judge + automatic metrics).
  - General: a subset of a general benchmark to check forgetting.
- Merge LoRA → quantize (AWQ or GGUF) → serve with vLLM (OpenAI-compatible) → load test.

**Stretch**
- Compare: prompting a large model vs RAG + small model vs fine-tuned small vs fine-tuned + RAG.
- Multi-LoRA serving (several domain adapters on one base model).
- Deploy a demo on HF Spaces / Modal.

## Tech stack
Unsloth, TRL, PEFT, bitsandbytes, `llm-compressor`/AutoAWQ or llama.cpp (GGUF), vLLM, Locust/k6 (load test), W&B, HF Hub.

## Data (ideas)
- Public FAQ and support datasets on the HF Hub (check licenses), open legal corpora (EUR-Lex, US Code), open medical-literacy sources.
- Use `PRD_TEMPLATE.md` to define the expected behavior (tone, boundaries, when to refuse).

## Milestones
1. **Week 1:** Dataset + eval set + baselines (base model & large model via prompting).
2. **Week 2:** QLoRA training + domain & general eval.
3. **Week 3:** Quantization + vLLM serving + load test.
4. **Week 4:** Comparison with RAG, model card, demo, blog post.

## Evaluation
| Metric | Notes |
|---|---|
| Domain score (judge + automatic) | Base vs fine-tuned vs large model |
| General benchmark score | Forgetting check |
| Accuracy drop from quantization | FP16 vs 4-bit |
| Throughput (tok/s), p95 latency, cost per 1M tokens | Serving |

## Common pitfalls
- A wrong chat template makes the model produce odd output; check the tokenizer template.
- Overfitting to homogeneous synthetic data; ensure diversity.
- Evaluating only the domain; forgetting must be checked too.
- Releasing weights without honoring the base model's license.

## Open-source angle
- Release the LoRA adapter (usually lighter and license-friendlier than merged weights), the dataset and a full model card on the HF Hub.
- Contribute a recipe, bug fix or benchmark result to Unsloth, vLLM or llm-compressor.
- Provide a one-command local demo (Ollama/GGUF) so anyone can try it.

## How to present it
- **CV:** "Fine-tuned Qwen 3B (QLoRA) for e-commerce support; domain score +X vs base and on par with a large model at 20× lower cost; AWQ 4-bit vLLM serving reaches N req/s on 1 GPU."

## References
- QLoRA paper (Dettmers et al., 2023), LoRA (Hu et al., 2021)
- Unsloth, vLLM, llm-compressor documentation
