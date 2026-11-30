# LLM Inference Optimization & Serving Benchmark

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / AI Infra · **Estimate:** 3–4 weeks

Take one open-weight model (e.g. 7B–8B) and **optimize its serving systematically**: compare engines (vLLM, SGLang, llama.cpp, optionally TensorRT-LLM), quantization (FP16, FP8/INT8, AWQ/GPTQ 4-bit) and inference techniques (continuous batching, prefix caching, speculative decoding, chunked prefill). The result is a report of **throughput vs latency vs cost vs quality** and a recommended configuration per workload.

## Why it matters
- Inference cost is the largest expense for many AI teams. Engineers who can cut it 2–5× are in demand.
- It proves systems understanding (GPU memory, KV cache, batching) that API-only users rarely have.

## Skills demonstrated
Inference engines, quantization, KV cache & paged attention, prefix caching, speculative decoding, load testing, serving metrics (TTFT, ITL/TPOT, throughput, goodput), capacity planning, cost-per-token analysis.

## Scope
**MVP**
- Model: one 7B–8B instruct model (permissive license).
- Realistic workloads, at least two profiles:
  - **Chat:** short–medium prompts, medium outputs
  - **RAG:** long prompts (2k–8k tokens) sharing a prefix (the system prompt)
- Experiment matrix: engine × quantization × feature (prefix caching on/off, speculative decoding on/off).
- Load tests at several concurrency levels (1, 8, 32, 64, ...) until saturation.
- Quality: a small eval subset (e.g. 200 questions) to check quantization degradation.
- Report: throughput vs p95 latency curves per configuration, and cost per 1M tokens at real GPU rental prices.

**Stretch**
- SLO-aware: the cheapest configuration that meets the SLO (e.g. TTFT p95 < 500 ms) = "goodput".
- Multi-LoRA serving: many adapters on one base model.
- GPU comparison (e.g. L4 vs A10G vs rented A100/H100) for capacity planning.
- Disaggregated prefill/decode (experimental) or tensor parallel 1 vs 2 GPUs.

## Architecture
```
Workload generator (real prompt dataset, realistic length distribution)
        │  stepped concurrency
        ▼
Engine (vLLM | SGLang | llama.cpp) × quant × features  ──► Prometheus metrics (GPU util, KV-cache usage)
        │
        ▼
JSON results ─► analysis (pandas) ─► curves + cost table ─► per-workload recommendation
```

## Tech stack
vLLM, SGLang, llama.cpp server, (optional) TensorRT-LLM; `vllm bench` / GuideLLM / Locust / k6 for load tests; `llm-compressor` or AutoAWQ for quantization; Prometheus + Grafana; `nvidia-smi`/DCGM exporter; pandas + plotly. Rented GPUs (RunPod, Lambda, Modal, etc.).

## Milestones
1. **Week 1:** Benchmark harness + workloads + a vLLM FP16 baseline; validate the metrics.
2. **Week 2:** Engine × quantization matrix; quality eval.
3. **Week 3:** Prefix caching, speculative decoding, parameter tuning (max batch, max tokens); cost analysis.
4. **Week 4:** SLO/goodput analysis, report, blog post.

## Evaluation
| Metric | Notes |
|---|---|
| TTFT p50/p95 | Time to first token |
| TPOT / ITL | Time per output token |
| Throughput (tok/s, req/s) | At different concurrency |
| Goodput | Requests per second that meet the SLO |
| Cost per 1M tokens | GPU price per hour ÷ throughput |
| Quality degradation | Eval-subset accuracy vs FP16 |

## Common pitfalls
- Benchmarking with uniform synthetic prompts; real length distributions matter a lot.
- No warmup, or not recording engine/driver versions, so results are not reproducible.
- Measuring throughput without latency, or the reverse.
- Claiming quantization has "no loss" without a quality eval.

## Open-source angle
- Publish the harness and raw results (with hardware + versions) so others can add GPUs and engines; make it a community-fed benchmark.
- Contribute a benchmark, doc fix or bug report to vLLM or SGLang (maintainers love reproducible perf reports).
- Share your tuned configs as ready-to-use Docker Compose files.

## How to present it
- **CV:** "Optimized serving of an 8B model: AWQ 4-bit + prefix caching in vLLM raised goodput 3.1× at a TTFT p95 < 500 ms SLO and cut cost from $X to $Y per 1M tokens, with < 1 point accuracy loss."
- **Interview:** explain paged attention, why continuous batching raises throughput, and when speculative decoding does not help.

## References
- vLLM / PagedAttention paper (Kwon et al., 2023), SGLang (RadixAttention)
- vLLM docs (benchmarking, quantization, speculative decoding)
- "LLM inference performance engineering" (Databricks), Anyscale on continuous batching
