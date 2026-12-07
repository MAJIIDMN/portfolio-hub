# Portfolio Hub: Data Science & AI/ML Engineering

An index of 56 portfolio project ideas, with a guide for each one. The goal is **open-source-first, globally relevant work**: public datasets, permissive licenses, packages and models other people can install, and contributions back to the ecosystem.

Every project folder contains:

- `GUIDELINE.md`: the full guide (goal, architecture, data, milestones, evaluation, deliverables, pitfalls, open-source angle, how to present it).
- `README.md`: a draft public README to fill in with real numbers when you release the repo.

Shared templates live in [`_templates/`](./_templates). The suggested build order is in [`ROADMAP.md`](./ROADMAP.md). Browse everything visually in [`index.html`](./index.html).

## Legend

- **Level:** ⭐⭐ intermediate · ⭐⭐⭐ advanced
- **Role:** DS = Data Scientist · MLE = ML Engineer · AIE = AI Engineer · FS = Full-stack / Web Engineer

## Projects

### 1. Next-generation RAG (`rag/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [visual-document-rag](./rag/visual-document-rag) | ⭐⭐⭐ | AIE | RAG over table- and chart-heavy PDFs with ColPali-style retrieval |
| [grounded-rag-abstention](./rag/grounded-rag-abstention) | ⭐⭐ | AIE | RAG that knows when to say "I don't know", with citations |
| [graphrag-hybrid-search](./rag/graphrag-hybrid-search) | ⭐⭐⭐ | AIE | Knowledge graph + vectors + BM25 + reranker, compared quantitatively |
| [multilingual-rag-benchmark](./rag/multilingual-rag-benchmark) | ⭐⭐ | AIE/DS | Open benchmark of embeddings and rerankers across languages |
| [agentic-context-engineering](./rag/agentic-context-engineering) | ⭐⭐⭐ | AIE | Agentic retrieval + context engineering vs a strong classic RAG baseline |

### 2. Agents & MCP (`agents/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [mcp-server-open-data](./agents/mcp-server-open-data) | ⭐⭐ | AIE | Published MCP server for open data (World Bank, Eurostat, data.gov, ...) |
| [data-analyst-agent](./agents/data-analyst-agent) | ⭐⭐ | AIE/DS | NL → SQL → sandboxed execution → charts + insight |
| [persistent-memory-agent](./agents/persistent-memory-agent) | ⭐⭐⭐ | AIE | Agent with long-term memory that learns from failures |
| [browser-automation-agent](./agents/browser-automation-agent) | ⭐⭐⭐ | AIE | Computer/browser-use agent for real web tasks |
| [multi-agent-research-team](./agents/multi-agent-research-team) | ⭐⭐ | AIE | Planner–researcher–critic–writer with traceable runs |
| [a2a-agent-network](./agents/a2a-agent-network) | ⭐⭐⭐ | AIE | Cross-framework agents that discover and delegate over the A2A protocol |
| [coding-agent-swebench](./agents/coding-agent-swebench) | ⭐⭐⭐ | AIE/MLE | Minimal sandboxed coding agent evaluated on SWE-bench Verified |

### 3. Evals & LLMOps (`evals-llmops/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [eval-harness-ci-gate](./evals-llmops/eval-harness-ci-gate) | ⭐⭐ | AIE/MLE | PRs fail automatically when LLM quality regresses |
| [calibrated-llm-judge](./evals-llmops/calibrated-llm-judge) | ⭐⭐ | AIE/DS | LLM-as-judge validated against human labels |
| [llm-observability-dashboard](./evals-llmops/llm-observability-dashboard) | ⭐⭐ | MLE | Latency, cost, hallucination and drift monitoring |
| [red-teaming-guardrails](./evals-llmops/red-teaming-guardrails) | ⭐⭐⭐ | AIE | Prompt injection, jailbreaks, measured guardrails |
| [agent-trajectory-evals](./evals-llmops/agent-trajectory-evals) | ⭐⭐ | AIE | Tool-call, policy and pass^k reliability checks for agents |

### 4. Fine-tuning & small models (`finetuning-slm/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [grpo-verifiable-rewards](./finetuning-slm/grpo-verifiable-rewards) | ⭐⭐⭐ | MLE | RL fine-tuning (GRPO) with verifiable rewards |
| [reasoning-distillation](./finetuning-slm/reasoning-distillation) | ⭐⭐⭐ | MLE | Big model teaches a small one; cost vs accuracy trade-off |
| [domain-slm-lora](./finetuning-slm/domain-slm-lora) | ⭐⭐ | MLE/AIE | Domain-specific SLM + LoRA + quantization + vLLM |
| [on-device-edge-ai](./finetuning-slm/on-device-edge-ai) | ⭐⭐ | MLE | Models running locally on laptop/phone/browser |
| [rl-search-agent](./finetuning-slm/rl-search-agent) | ⭐⭐⭐ | MLE | RL environment + GRPO to teach a small model when and how to search |

### 5. Multimodal & voice (`multimodal-voice/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [realtime-voice-agent](./multimodal-voice/realtime-voice-agent) | ⭐⭐⭐ | AIE | Low-latency STT → LLM → TTS, multilingual |
| [video-understanding-search](./multimodal-voice/video-understanding-search) | ⭐⭐ | AIE | Summaries and moment search in long videos |
| [document-extraction-pipeline](./multimodal-voice/document-extraction-pipeline) | ⭐⭐ | AIE/DS | Documents → structured JSON + per-field accuracy |
| [vla-robot-policy](./multimodal-voice/vla-robot-policy) | ⭐⭐⭐ | MLE/AIE | Fine-tune a small vision-language-action model to control a robot arm |

### 6. Data Science & classic ML (`data-science-ml/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [timeseries-foundation-forecasting](./data-science-ml/timeseries-foundation-forecasting) | ⭐⭐ | DS | Chronos/TimesFM vs classical baselines |
| [causal-inference-uplift](./data-science-ml/causal-inference-uplift) | ⭐⭐⭐ | DS | "Did the promotion actually increase sales?" |
| [recommender-system-e2e](./data-science-ml/recommender-system-e2e) | ⭐⭐⭐ | MLE/DS | Two-tower retrieval + reranker + simulated A/B test |
| [production-ml-pipeline](./data-science-ml/production-ml-pipeline) | ⭐⭐ | MLE | Feature store, registry, monitoring, retraining |
| [fraud-anomaly-detection](./data-science-ml/fraud-anomaly-detection) | ⭐⭐ | DS | Class imbalance + cost-based thresholds |
| [tabular-foundation-models](./data-science-ml/tabular-foundation-models) | ⭐⭐ | DS | TabPFN/TabICL vs tuned gradient boosting, with a selection guide |

### 7. AI/MLOps & infrastructure (`mlops/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [llm-inference-optimization](./mlops/llm-inference-optimization) | ⭐⭐⭐ | MLE | Benchmark and tune LLM serving: quantization, batching, speculative decoding |
| [ai-gateway-routing-caching](./mlops/ai-gateway-routing-caching) | ⭐⭐ | AIE/MLE | Multi-model gateway: routing, fallback, semantic cache, budgets |
| [kubernetes-model-serving](./mlops/kubernetes-model-serving) | ⭐⭐⭐ | MLE | GitOps + autoscaling + canary with automatic rollback |
| [streaming-feature-platform](./mlops/streaming-feature-platform) | ⭐⭐⭐ | MLE | Real-time features from event streams, no training–serving skew |
| [distributed-training-ray](./mlops/distributed-training-ray) | ⭐⭐⭐ | MLE | Fault-tolerant multi-GPU training + spot-cost analysis |
| [embedding-pipeline-ops](./mlops/embedding-pipeline-ops) | ⭐⭐ | MLE/AIE | Incremental vector index updates, blue-green re-index, model migration |
| [disaggregated-llm-serving](./mlops/disaggregated-llm-serving) | ⭐⭐⭐ | MLE | Cache-aware routing and prefill/decode disaggregation with llm-d |

### 8. AI microservices & distributed systems (`ai-microservices/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [event-driven-ai-pipeline](./ai-microservices/event-driven-ai-pipeline) | ⭐⭐ | MLE/AIE | AI document pipeline as event-driven services: outbox, idempotency, DLQ |
| [durable-agent-workflows](./ai-microservices/durable-agent-workflows) | ⭐⭐⭐ | AIE/MLE | Long-running, human-in-the-loop agents that survive crashes (Temporal) |
| [ai-api-platform](./ai-microservices/ai-api-platform) | ⭐⭐⭐ | MLE | Multi-tenant AI API: gateway, rate limits, async jobs, usage metering |

### 9. Web engineering & Web3 (`web/`)
| Project | Level | Role | Core idea |
|---|---|---|---|
| [modular-monolith-to-microservices](./web/modular-monolith-to-microservices) | ⭐⭐⭐ | FS | One app evolved monolith → modular monolith → microservices (strangler fig) |
| [server-first-rendering-benchmark](./web/server-first-rendering-benchmark) | ⭐⭐ | FS | SPA vs RSC vs islands vs hypermedia on Core Web Vitals |
| [local-first-collab-app](./web/local-first-collab-app) | ⭐⭐⭐ | FS | Offline-first collaboration with CRDTs and sync engines |
| [generative-ui-web-app](./web/generative-ui-web-app) | ⭐⭐ | FS/AIE | AI streams typed UI components via tool calls, vs chat-only |
| [smart-account-dapp](./web/smart-account-dapp) | ⭐⭐⭐ | FS | Seedless, gasless dApp: passkeys, ERC-4337/EIP-7702, session keys |
| [x402-agent-payments](./web/x402-agent-payments) | ⭐⭐ | AIE/FS | Pay-per-call APIs for AI agents over HTTP 402 with spending limits |
| [onchain-analytics-pipeline](./web/onchain-analytics-pipeline) | ⭐⭐ | DS | Stablecoin and payment flows on L2s, modelled with dbt + DuckDB |
| [webmcp-agent-ready-app](./web/webmcp-agent-ready-app) | ⭐⭐ | FS/AIE | Expose app flows to browser agents as WebMCP tools, vs a screenshot agent |
| [hybrid-browser-ai-runtime](./web/hybrid-browser-ai-runtime) | ⭐⭐ | FS/AIE | Built-in model → WebGPU → server fallback for AI features in the browser |
| [wasm-component-plugins](./web/wasm-component-plugins) | ⭐⭐⭐ | FS | Sandboxed multi-language plugins as WebAssembly components (WASI 0.3) |
| [agent-identity-reputation](./web/agent-identity-reputation) | ⭐⭐⭐ | AIE/FS | ERC-8004 agent identities + receipt-gated reviews, attacked with sybils |
| [rwa-tokenized-fund-vault](./web/rwa-tokenized-fund-vault) | ⭐⭐⭐ | FS | Permissioned tokenized-fund vault: NAV oracle, redemptions, invariants |
| [zkml-verifiable-inference](./web/zkml-verifiable-inference) | ⭐⭐⭐ | MLE/AIE | ZK proofs of ML inference verified on-chain, with a cost-vs-size study |
| [prediction-market-calibration](./web/prediction-market-calibration) | ⭐⭐ | DS/AIE | Calibration of prediction markets vs leakage-controlled LLM forecasters |

## Principles for every project

1. **Finished beats many.** One deployed, documented project is worth more than five notebooks.
2. **Always have numbers.** Every claim is backed by a metric, a baseline and a cost.
3. **Show the process.** Keep an `EXPERIMENT_LOG.md`, including failed experiments.
4. **Anyone can try it.** A hosted demo (HF Spaces / Streamlit / Vercel) or at minimum `docker compose up`.
5. **Open by default.** Permissive license, public data, reproducible runs, and a release others can install: a PyPI/npm package, a Hugging Face dataset or model, or a merged upstream PR. See [`_templates/OPEN_SOURCE_PLAYBOOK.md`](./_templates/OPEN_SOURCE_PLAYBOOK.md).
6. **Check licenses.** Verify dataset and model licenses and API terms of service before using or redistributing anything.
