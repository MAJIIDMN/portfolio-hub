# 🎯 Did This Promotion Really Work? (Causal Inference & Uplift)

> Estimate the causal effect of a campaign, use uplift modeling to target customers who are actually influenced, and simulate ROI.

> **Built:** [causal-inference-uplift](https://github.com/MAJIIDMN/causal-inference-uplift) analyses the 64,000-customer Hillstrom email test; the answer is that sending the men's email to everyone earns $128 per 1,000 customers and per-customer targeting does not beat it. A simulated campaign with a known 4.5-point effect shows naive comparison off by 5.4 points and doubly robust by 0.2. It runs on [causalkit](https://github.com/MAJIIDMN/causalkit).

📄 [Executive memo](docs/EXECUTIVE_MEMO.md)

## A/B results
| Treatment | Conversion | Uplift vs control | 95% CI |
|---|---|---|---|

## Uplift models
| Model | Qini | AUUC |
|---|---|---|
| T-learner | | |
| X-learner | | |
| Causal forest | | |

![qini](docs/images/qini.png)

## Targeting policy
| Policy | Incremental conversions | Cost | ROI |
|---|---|---|---|
| Send to everyone | | | |
| Top 30% by uplift | | | |

## Observational (semi-synthetic, true effect = ___)
| Method | Estimate | Bias |
|---|---|---|
| Naive | | |
| IPW | | |
| Doubly robust | | |
