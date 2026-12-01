# 🚦 Disaggregated LLM Serving on Kubernetes

> Round-robin vs cache-aware routing vs prefill/decode disaggregation, measured on chat, RAG and agent workloads with real SLOs and cost.

## Results
| Topology | Workload | TTFT p95 | ITL p95 | Goodput @SLO | Cache hit | $/1M tokens |
|---|---|---|---|---|---|---|
| Round-robin | chat / RAG / agent | | | | | |
| Cache-aware routing | chat / RAG / agent | | | | | |
| P/D disaggregation | chat / RAG / agent | | | | | |

## Quickstart
```bash
make cluster   # kind or cloud
make deploy TOPOLOGY=cache-aware
make load WORKLOAD=rag && make report
```
