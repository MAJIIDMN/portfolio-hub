# Roadmap (~6 months)

You do not need all 56 projects. Aim for **5–7 strong ones** that complement each other. Treat the rest as an idea bank or mini-projects.

## Core combination

| Slot | Primary pick | Alternative |
|---|---|---|
| Advanced RAG + evals | `rag/grounded-rag-abstention` | `rag/visual-document-rag` |
| Agent + MCP | `agents/data-analyst-agent` (+ `mcp-server-open-data` as its tool) | `agents/multi-agent-research-team` or `agents/a2a-agent-network` |
| Evals / LLMOps | `evals-llmops/eval-harness-ci-gate` (wired into your RAG project) | `calibrated-llm-judge` |
| Fine-tuning SLM | `finetuning-slm/domain-slm-lora` | `grpo-verifiable-rewards` |
| Strong classic DS | `data-science-ml/causal-inference-uplift` | `timeseries-foundation-forecasting` |
| MLOps / deployed product | `data-science-ml/production-ml-pipeline` | `recommender-system-e2e` |

> Tip: design the projects to **connect**. The eval harness tests your RAG app, the MCP server is the data analyst agent's tool, and the fine-tuned model powers the RAG app. That tells one story: "I can build end-to-end AI systems."

## Alternative track: AI/MLOps focus

If you are aiming for ML Engineer / ML Platform roles, swap the "Fine-tuning SLM" and "Classic DS" slots for projects from `mlops/`:

| Slot | Pick |
|---|---|
| Serving & cost | `mlops/llm-inference-optimization` (serve the model from `domain-slm-lora`) |
| Platform | `mlops/kubernetes-model-serving` (serve models from `production-ml-pipeline`) |
| RAG operations | `mlops/embedding-pipeline-ops` (attached to your RAG project) |
| Bonus | `mlops/ai-gateway-routing-caching` in front of all the models above |

## Alternative track: agentic systems focus

If you are aiming for AI Engineer roles centred on agents, build a connected agent stack:

| Slot | Pick |
|---|---|
| Tools | `agents/mcp-server-open-data` (agent ↔ tool via MCP) |
| Agent network | `agents/a2a-agent-network` (agent ↔ agent via A2A; the data agent uses the MCP server) |
| Agent evals | `evals-llmops/agent-trajectory-evals` (run against the network, gated in CI) |
| Bonus | `agents/coding-agent-swebench` for a well-known public benchmark number |

## Alternative track: AI backend & microservices focus

If you are aiming for AI platform or backend-heavy ML Engineer roles, show that you can run AI inside a real service landscape:

| Slot | Pick |
|---|---|
| Event-driven pipeline | `ai-microservices/event-driven-ai-pipeline` (wraps `document-extraction-pipeline`) |
| Product platform | `ai-microservices/ai-api-platform` (puts tenants, limits and billing in front of your models) |
| Reliability | `ai-microservices/durable-agent-workflows` (long-running agents that survive failures) |
| Bonus | `mlops/disaggregated-llm-serving` behind the API platform |

## Alternative track: Web & Web3 focus

If you are aiming for full-stack roles, or want to show web engineering next to your AI work:

| Slot | Pick |
|---|---|
| Architecture | `web/modular-monolith-to-microservices` (the system-design story, with numbers) |
| Frontend & performance | `web/server-first-rendering-benchmark` or `web/local-first-collab-app` |
| AI-native web | `web/generative-ui-web-app` or `web/webmcp-agent-ready-app` (the same app, made usable by agents) |
| Platform depth | `web/hybrid-browser-ai-runtime` or `web/wasm-component-plugins` |
| Web3 | `web/smart-account-dapp` + `web/x402-agent-payments` (agents paying per call with scoped wallets) |
| Web3 trust layer | `web/agent-identity-reputation` (reputation for the x402 agents) + `web/zkml-verifiable-inference` as its validator |
| Web3 finance | `web/rwa-tokenized-fund-vault` |
| Bonus (DS) | `web/onchain-analytics-pipeline` or `web/prediction-market-calibration` |

## Open-source track (runs alongside everything)

Make open source a visible thread in your profile:

| When | Action |
|---|---|
| Month 1 | Pick the 3–5 libraries you use most; read their `CONTRIBUTING.md`; filter issues by `good first issue` |
| Months 2–3 | Land 1–2 small upstream PRs (docs fix, bug fix, test, example) |
| Months 4–6 | Publish one package, dataset or model from your projects, and land one larger upstream contribution |

Details: [`_templates/OPEN_SOURCE_PLAYBOOK.md`](./_templates/OPEN_SOURCE_PLAYBOOK.md).

## Month-by-month plan

| Month | Focus | Output |
|---|---|---|
| 1 | Foundations: repo template, `grounded-rag-abstention` MVP | Repo #1 + demo |
| 2 | `eval-harness-ci-gate` attached to repo #1; first case study | Repo #2 + blog post #1 |
| 3 | `mcp-server-open-data` + `data-analyst-agent` | Repos #3–4 + demo video |
| 4 | `causal-inference-uplift` or `timeseries-foundation-forecasting` | Repo #5 + blog post #2 |
| 5 | `domain-slm-lora` (or GRPO if you have GPU access) | Repo #6 + model on HF Hub |
| 6 | `production-ml-pipeline`; polish all READMEs, record demos, update CV/LinkedIn | Final portfolio |

## Weekly rhythm

- **Mon–Thu:** build and experiment (log in `EXPERIMENT_LOG.md`).
- **Fri:** evaluate and update the results table in the README.
- **Weekend:** write or edit the case study; post a short progress update on LinkedIn or X.

## Done checklist

Use [`_templates/PROJECT_CHECKLIST.md`](./_templates/PROJECT_CHECKLIST.md).
