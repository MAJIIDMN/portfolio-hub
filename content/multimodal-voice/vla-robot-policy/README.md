# 🦾 Vision-Language-Action Robot Policy

> A small open VLA fine-tuned in LeRobot to follow language instructions in simulation, compared with an imitation-learning baseline on seen and unseen tasks.

![rollouts](docs/images/rollouts.gif)

## Results
| Policy | Seen tasks | Unseen instructions | Unseen scenes | Control Hz |
|---|---|---|---|---|
| ACT baseline | | | | |
| SmolVLA (fine-tuned) | | | | |

## Quickstart
```bash
uv sync
make eval POLICY=configs/smolvla_libero.yaml
```
