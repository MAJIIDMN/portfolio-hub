# 🧮 Fault-Tolerant Distributed Training

> Multi-GPU fine-tuning with Ray Train + FSDP that recovers automatically when a worker dies, with scaling and cost reports.

## Scaling
| GPUs | Strategy | Throughput | Efficiency | Peak memory/GPU |
|---|---|---|---|---|
| 1 | – | | 100% | |
| 2 | FSDP | | | |
| 4 | FSDP | | | |

## Fault tolerance
| Scenario | Recovery time | Steps lost |
|---|---|---|
| 1 worker killed | | |
| Spot preemption | | |

## Cost
| Mode | Cost per run |
|---|---|
| On-demand | |
| Spot (including restarts) | |

## Run
```bash
ray up cluster.yaml && make train GPUS=4 && make chaos
```
