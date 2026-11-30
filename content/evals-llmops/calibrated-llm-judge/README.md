# ⚖️ How Far Can You Trust an LLM Judge?

> A calibration study of LLM-as-judge against human labels: agreement, bias and cost.

## Main results
| Judge configuration | Kappa vs humans | Spearman | Cost/1k | Notes |
|---|---|---|---|---|
| Human–human (ceiling) | | | – | |
| Large model + rubric + reasoning | | | | |
| Small model + rubric | | | | |
| No rubric | | | | |

## Biases
| Bias | Magnitude | Mitigation |
|---|---|---|
| Position | | |
| Answer length | | |
| Self-preference | | |

## Reproduce
```bash
uv sync && make judge && make analyze
```
