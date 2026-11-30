# 🎯 GRPO on Verifiable Rewards

> Fine-tuning a small model with reinforcement learning (GRPO) using automatically verified rewards.

🤗 Model: `<hf-link>` · 📈 W&B report: `<link>`

## Results (held-out)
| Model | pass@1 | pass@8 | Response length | GPU-hours |
|---|---|---|---|---|
| Base | | | | – |
| SFT | | | | |
| GRPO (correctness + format) | | | | |
| GRPO (+ length penalty) | | | | |

![curves](docs/images/training_curves.png)

## Reward design
| Component | Weight | Verifier |
|---|---|---|
| Correctness | | |
| Format | | |

## Reproduce
```bash
uv sync && make eval-base && make sft && make grpo && make eval
```
