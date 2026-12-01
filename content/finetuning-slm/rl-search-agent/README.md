# 🔎 RL-Trained Search Agent

> A reusable RL environment for tool-using search, and a small model trained with GRPO to search only when it helps.

## Results
| Model | EM (in-domain) | EM (OOD) | Searches/question | Cost / 1k questions |
|---|---|---|---|---|
| Small model, prompted | | | | |
| Small model, always retrieve | | | | |
| Small model, RL-trained | | | | |
| Large model, prompted | | | | |

Environment: `<hub link>` · Model: `<HF link>`

## Quickstart
```bash
uv sync
make index && make eval MODEL=baseline
make train CONFIG=configs/grpo_1p5b.yaml
```
