# Fault-Tolerant Distributed Training (Ray / FSDP)

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / ML Infra · **Estimate:** 3–4 weeks

Build a **multi-GPU** (optionally multi-node) training pipeline for fine-tuning a model (e.g. a 1B–8B LLM or a vision model) that is **resilient to interruptions**: periodic checkpoints, automatic resume after a worker dies (e.g. a spot/preemptible instance is terminated), and a report on **scaling efficiency** and **cost per run**.

## Why it matters
- Large-scale training is expensive. Infra teams need people who understand parallelism, checkpointing and cutting cost with spot instances.
- It separates you from candidates who have only trained on a single Colab GPU.

## Skills demonstrated
Data parallelism (DDP), sharded training (FSDP/ZeRO), mixed precision, gradient checkpointing, Ray Train/Ray clusters, checkpointing to object storage, fault tolerance, profiling (throughput, MFU), spot vs on-demand cost analysis.

## Scope
**MVP**
- Task: SFT a small LLM or train a vision model on a public dataset.
- Train with Ray Train + PyTorch (DDP, then FSDP) on 1 → 2 → 4 GPUs (rented hourly).
- Periodic checkpoints to S3/GCS/MinIO; automatic resume after failure.
- **Chaos test:** kill a worker mid-training; measure recovery time and lost progress.
- Scaling report: throughput (samples/s or tokens/s) and efficiency vs ideal linear.
- Track to MLflow/W&B.

**Stretch**
- Compare DDP vs FSDP vs DeepSpeed ZeRO-2/3 for memory and speed.
- Run on real spot instances; compute savings vs on-demand including restart overhead.
- Profile with the PyTorch Profiler; find bottlenecks (data loading, communication).
- Compute MFU (model FLOPs utilization).

## Architecture
```
Ray cluster (head + GPU workers, possibly spot)
   └─ Ray Train (TorchTrainer, FSDP)
        ├─ data loader (Ray Data / streaming dataset)
        ├─ checkpoint every N steps ─► object storage
        └─ metrics ─► MLflow / W&B
Worker dies ─► Ray detects ─► restart from the last checkpoint
```

## Tech stack
PyTorch (DDP/FSDP), Ray Train + Ray Data, (optional) DeepSpeed, Hugging Face Transformers/Accelerate, MinIO/S3/GCS, MLflow/W&B, PyTorch Profiler; rented GPUs (RunPod, Lambda, Modal) or a cloud with spot (GCP/AWS).

## Milestones
1. **Week 1:** Single-GPU training baseline + throughput metrics + checkpointing.
2. **Week 2:** Ray Train multi-GPU (DDP → FSDP); scaling report.
3. **Week 3:** Fault tolerance + chaos test; spot instances.
4. **Week 4:** Profiling, cost analysis, documentation.

## Evaluation
| Metric | Notes |
|---|---|
| Throughput & scaling efficiency | 1/2/4 GPUs vs ideal linear |
| Peak GPU memory | DDP vs FSDP vs ZeRO |
| Recovery time & lost progress | When a worker is killed |
| Cost per run | On-demand vs spot (including restarts) |
| Final model quality | Equals the single-GPU baseline (distribution did not break it) |

## Common pitfalls
- Measuring only total time without per-step throughput; you will not know where the bottleneck is.
- Checkpointing too rarely (lots of lost progress) or too often (I/O slows training).
- Forgetting to save optimizer and RNG state, so resume is not identical.
- Forgetting to shut down GPU instances; set a budget alert!

## Open-source angle
- Publish the training template (config-driven, checkpoint/resume tested) as a reusable repo.
- Contribute docs, examples or fixes to Ray Train, Accelerate or TRL for multi-node setups.
- Share your scaling and cost tables with hardware details so others can compare.

## How to present it
- **CV:** "Built fault-tolerant distributed training (Ray Train + FSDP) for fine-tuning a 3B model; 88% scaling efficiency at 4 GPUs, automatic resume in 90 s after preemption, 62% cheaper using spot."

## References
- Ray Train documentation (fault tolerance, checkpointing), PyTorch FSDP tutorial
- ZeRO paper (Rajbhandari et al., 2020)
- Hugging Face "The Ultra-Scale Playbook"
