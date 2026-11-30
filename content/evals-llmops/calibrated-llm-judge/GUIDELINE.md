# Calibrated LLM-as-Judge

**Level:** ⭐⭐ · **Role:** AI Engineer / Data Scientist · **Estimate:** 2–3 weeks

A study and tool that answers: **"how far can an LLM be trusted as a grader?"** Collect human labels for one task (for example grading customer-support answers), measure how closely various judge configurations agree with humans, find their biases, and tune the judge until it is reliable enough.

## Why it matters
- Nearly every LLM team uses an LLM judge, but few validate it. This project combines statistics (a DS strength) with LLMOps.
- The result can be reused by `eval-harness-ci-gate`.

## Skills demonstrated
Annotation design, inter-annotator agreement, agreement metrics (Cohen's kappa, Spearman, Krippendorff's alpha), bias analysis (position, length, self-preference), prompt optimization, cost analysis.

## Scope
**MVP**
- Task: grade answer quality (1–5 scale or pass/fail) for 200–400 question–answer pairs.
- Human labels: you plus 1–2 friends or colleagues (at least 100 items double-labeled to measure human–human agreement).
- Judge variants: different models (large vs small), scales (binary vs Likert), with/without a rubric, with/without reasoning, pairwise vs pointwise.
- Measure each variant's agreement with humans and compare it with human–human agreement (the ceiling).

**Stretch**
- Bias tests: swap order (position bias), lengthen answers without adding content (verbosity bias), self-preference.
- Automatic judge-prompt optimization (e.g. DSPy) with a held-out set.
- Fine-tune a small judge (distilled from a large judge) and compare cost.

## Tech stack
pandas, scipy, `krippendorff`, `scikit-learn` (kappa), an LLM API, Argilla/Label Studio (annotation), DSPy (stretch), Streamlit for an interactive report.

## Data
- Generate answers of varied quality from several models for questions in your chosen domain, or use public preference datasets (MT-Bench human judgments, Chatbot Arena conversations) for validation.

## Milestones
1. **Week 1:** Design the rubric + annotation guideline; annotate and measure human–human agreement.
2. **Week 2:** Run all judge variants; compute agreement & cost.
3. **Week 3:** Bias analysis, judge optimization, report + recommendations.

## Evaluation
| Metric | Notes |
|---|---|
| Cohen's kappa / Spearman vs humans | Primary |
| Human–human agreement | Realistic upper bound |
| Bias magnitude | Score change due to position/length |
| Cost per 1,000 judgments | Practicality |

## Common pitfalls
- Only one annotator, so label noise is unknown.
- Reporting accuracy alone on imbalanced data; use kappa.
- Optimizing the judge prompt on the same set used for testing.

## Open-source angle
- Release the human-labeled dataset with a dataset card and a clear license.
- Ship the calibration tool as a package (`judge-calibrate`) that anyone can run on their own labels.
- Share findings with the authors of eval libraries that ship judges (Ragas, DeepEval, Inspect).

## How to present it
- **CV:** "Validated LLM-as-judge against 300 human labels; best judge reached kappa 0.72 (human–human 0.78) at 40× lower cost; identified a verbosity bias of +0.6 points."

## References
- Zheng et al., 2023: "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena"
- Shankar et al., 2024: "Who Validates the Validators?"
- Eugene Yan: writing on LLM evaluators
