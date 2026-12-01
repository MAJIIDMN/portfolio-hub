# Disaggregated LLM Serving on Kubernetes

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / AI Infra · **Estimate:** 4 weeks

Production LLM serving in 2026 runs on **Kubernetes-native inference stacks** such as llm-d (1.0 released in October 2026): an inference gateway that routes requests by **prefix-cache hits and load**, **prefill/decode disaggregation** across separate pods, and KV-cache offloading. Deploy such a stack, replay realistic workloads and find where each feature helps and where it hurts. The key question: **for which workloads do cache-aware routing and P/D disaggregation actually pay off?**

## Why it matters
- Inference is the largest AI infrastructure cost; these techniques are how large operators cut it.
- Research shows disaggregation is *not always* a win: for some workloads, KV transfer costs more than it saves. An engineer who can measure that is valuable.
- It complements `mlops/llm-inference-optimization` (single-server tuning) with fleet-level routing and scheduling.

## Skills demonstrated
Kubernetes, Gateway API Inference Extension, vLLM/SGLang, KV cache and prefix caching, P/D disaggregation, workload characterization, load testing with SLOs (TTFT, ITL, goodput), Prometheus/Grafana, cost per million tokens.

## Scope
**MVP**
- A small cluster (cloud GPUs by the hour, or a single multi-GPU node) with a small open model.
- Three topologies: **round-robin** across vLLM replicas → **prefix-cache- and load-aware routing** → **P/D disaggregation**.
- Workloads replayed from traces or generated: chat, RAG (long shared prefixes), and agentic multi-turn sessions.
- Measure TTFT, inter-token latency, throughput, goodput at an SLO, cache hit rate, GPU utilization and cost.
- A recommendation table: which topology for which workload.

**Stretch**
- Priority classes and load shedding when pools saturate.
- KV-cache offloading to CPU memory; measure the long-context effect.
- Session-affinity routing for agent workloads.
- A simulator (or an existing fleet simulator) calibrated with your measurements to explore configurations you cannot afford to run.
- No GPU budget? Run the routing experiments with CPU-friendly tiny models and clearly label the results as a functional demo.

## Architecture
```
Load generator (chat / RAG / agent traces)
        │
Inference gateway (Gateway API + endpoint picker: prefix-cache + load aware)
        │
   ┌────┴──────────────┐
Prefill pods ──KV──► Decode pods         (vs plain vLLM replicas)
        │
Prometheus ─► Grafana: TTFT · ITL · goodput · cache hit · $/1M tokens
```

## Tech stack
Kubernetes (kind for local, a GPU cloud for real runs), llm-d, Gateway API Inference Extension, vLLM (and optionally SGLang), Helm, Prometheus/Grafana, a load generator (e.g. GuideLLM, vLLM benchmark scripts), Python for analysis.

## Milestones
1. **Week 1:** Baseline deployment (round-robin replicas) and workload generator; SLOs defined.
2. **Week 2:** Cache- and load-aware routing; measure on each workload.
3. **Week 3:** P/D disaggregation; measure, including where it loses.
4. **Week 4:** Stretch features, cost analysis, recommendation report.

## Evaluation
| Metric | Notes |
|---|---|
| TTFT and ITL p50/p95 | Per topology × workload |
| Goodput at SLO | Requests/s that meet the latency targets |
| Prefix-cache hit rate | Effect of routing |
| GPU utilization | Efficiency |
| Cost per 1M tokens | At real hourly GPU prices |

## Common pitfalls
- Synthetic prompts with no shared prefixes, which make cache-aware routing look useless.
- Comparing topologies with different GPU counts or models.
- Forgetting cluster cost while GPUs sit idle; script setup and teardown.
- Copying vendor benchmark numbers instead of measuring your own.

## Open-source angle
- Publish workloads, Helm values and dashboards so others can reproduce the runs.
- Contribute guides, benchmark results or fixes to llm-d or the Gateway API Inference Extension.
- Write up the "when disaggregation does not help" findings.

## How to present it
- **CV:** "Deployed llm-d on Kubernetes; cache-aware routing raised goodput X% on RAG traffic, P/D disaggregation cut p95 ITL Y% on long-context workloads but lost Z% on short chat."

## References
- llm-d documentation and 1.0 release (October 2026)
- Kubernetes Gateway API Inference Extension
- DistServe, Splitwise and Mooncake papers
- Related: `mlops/llm-inference-optimization`, `mlops/kubernetes-model-serving`
