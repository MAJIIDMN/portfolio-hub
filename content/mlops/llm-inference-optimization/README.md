# ⚡ LLM Inference Optimization

> A systematic benchmark of engines, quantization and serving techniques for one 8B model: throughput, latency, quality and cost per million tokens.

## Recommendation per workload
| Workload | Best configuration | Goodput @SLO | $/1M tokens |
|---|---|---|---|
| Chat | | | |
| RAG (long prompts) | | | |

## Full results (GPU: ___)
| Engine | Quant | Prefix cache | Spec. decoding | TTFT p95 | TPOT | Throughput | Accuracy | $/1M tok |
|---|---|---|---|---|---|---|---|---|
| vLLM | FP16 | – | – | | | | | |
| vLLM | AWQ-4bit | ✓ | – | | | | | |
| SGLang | FP8 | ✓ | – | | | | | |

![curves](docs/images/throughput_vs_latency.png)

## Reproduce
```bash
make serve ENGINE=vllm QUANT=awq
make bench WORKLOAD=rag CONCURRENCY="1 8 32 64"
make report
```

## Add your GPU
See [CONTRIBUTING.md](CONTRIBUTING.md).
