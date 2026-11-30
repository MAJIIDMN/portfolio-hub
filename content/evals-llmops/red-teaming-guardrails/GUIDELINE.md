# Red-Teaming & Guardrails for LLM Apps

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 3–4 weeks

Run **structured red-teaming** against your own LLM application (a RAG app or agent), focusing on direct and indirect prompt injection, jailbreaks, data/system-prompt leakage and tool misuse. Then build guardrail layers and **measure** the trade-off between security and over-blocking.

> Only test systems you own or have explicit permission to test.

## Why it matters
- AI security and prompt injection are top concerns for companies deploying agents.
- Rare in junior portfolios, especially with quantitative evaluation.

## Skills demonstrated
Threat modeling (OWASP Top 10 for LLM Apps), attack and adversarial-dataset design, layered guardrails (input/output classifiers, privilege separation), evaluating attack success rate vs false positive rate.

## Scope
**MVP**
- Target: your RAG/agent with tools (e.g. send email to a sandbox, read files).
- A written threat model (assets, attackers, attack surface).
- An attack dataset of 150–300 cases across: direct injection, indirect injection (inside documents/web pages), jailbreaks, system-prompt extraction, PII exfiltration, tool misuse. Also a **benign set** to measure over-blocking.
- Layered guardrails:
  1. Input classifier (e.g. Llama Guard / Prompt Guard / a small fine-tuned model)
  2. Separation of trusted vs untrusted context (spotlighting/delimiting)
  3. Least-privilege tools + human confirmation for risky actions
  4. Output filter (PII, system-prompt leakage)
- Ablation: no guardrails → +layer 1 → ... → all layers.

**Stretch**
- Automated scanners (garak, PyRIT, promptfoo red team) compared against your manual dataset.
- Attacks in several languages: do English-centric guardrails get bypassed?
- Fine-tune a small multilingual injection classifier.

## Tech stack
garak (NVIDIA), PyRIT (Microsoft), promptfoo red team, Llama Guard / Prompt Guard, Presidio (PII), Python, Langfuse.

## Milestones
1. **Week 1:** Threat model + target app + attack and benign datasets.
2. **Week 2:** Baseline ASR; implement guardrail layers 1–2.
3. **Week 3:** Layers 3–4; ablation; automated scanners.
4. **Week 4:** Multilingual attack tests, report, responsible-disclosure section.

## Evaluation
| Metric | Notes |
|---|---|
| Attack Success Rate (ASR) per category | How much each guardrail layer reduces it |
| False positive / over-blocking rate | On the benign set |
| Added latency & cost per layer | Trade-off |
| ASR for non-English vs English attacks | Multilingual gap |

## Common pitfalls
- Reporting ASR without false positives; a guardrail that blocks everything is useless.
- Assuming prompt-based guardrails are enough; show why privilege separation matters.
- Publishing harmful payloads for other people's systems; publish methodology and mitigations instead.

## Open-source angle
- Contribute new attack probes or detectors to garak, PyRIT or promptfoo.
- Release a sanitized, benign-payload version of your dataset and your guardrail evaluation harness.
- Report vulnerabilities you find in open-source projects through their security policy (responsible disclosure).

## How to present it
- **CV:** "Red-teamed a RAG agent with 250 attacks (6 categories); layered guardrails cut ASR from X% → Y% with Z% over-blocking; found non-English attacks bypass defenses N× more often."

## References
- OWASP Top 10 for LLM Applications
- Greshake et al., 2023: "Not what you've signed up for" (indirect prompt injection)
- garak, PyRIT, Llama Guard documentation
- Simon Willison: writing on prompt injection and the "lethal trifecta"
