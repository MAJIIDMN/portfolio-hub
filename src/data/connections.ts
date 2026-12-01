// How projects relate, taken from the portfolio's own text. Not generated, so re-check
// this list when the roadmap or a guide changes which projects it pairs.
//
// "builds-on": one project feeds, tests or serves another. Sources: a guide names the
//   other project, or ROADMAP.md says to wire them together.
// "alternative": ROADMAP.md lists them as the primary pick and the alternative for the
//   same slot, so a plan usually needs only one of the two.

export type ConnectionKind = "builds-on" | "alternative";
export interface Connection { a: string; b: string; kind: ConnectionKind; why: string }

export const connections: Connection[] = [
  { a: "eval-harness-ci-gate", b: "grounded-rag-abstention", kind: "builds-on", why: "The eval harness gates changes to the RAG app." },
  { a: "data-analyst-agent", b: "mcp-server-open-data", kind: "builds-on", why: "The MCP server is the agent's data tool." },
  { a: "calibrated-llm-judge", b: "eval-harness-ci-gate", kind: "builds-on", why: "A validated judge makes the CI gate's scores trustworthy." },
  { a: "reasoning-distillation", b: "grpo-verifiable-rewards", kind: "builds-on", why: "Both train small reasoning models; the guides compare them." },
  { a: "production-ml-pipeline", b: "kubernetes-model-serving", kind: "builds-on", why: "The serving platform deploys the pipeline's models." },
  { a: "streaming-feature-platform", b: "fraud-anomaly-detection", kind: "builds-on", why: "Real-time features power online fraud scoring." },
  { a: "domain-slm-lora", b: "llm-inference-optimization", kind: "builds-on", why: "Serve and tune the fine-tuned model." },
  { a: "domain-slm-lora", b: "grounded-rag-abstention", kind: "builds-on", why: "The fine-tuned model can power the RAG app." },
  { a: "embedding-pipeline-ops", b: "grounded-rag-abstention", kind: "builds-on", why: "Keeps the RAG app's vector index fresh." },
  { a: "a2a-agent-network", b: "mcp-server-open-data", kind: "builds-on", why: "The network's data agent uses the MCP server as its tool." },
  { a: "agent-trajectory-evals", b: "a2a-agent-network", kind: "builds-on", why: "The trajectory suite evaluates the agent network." },
  { a: "agent-trajectory-evals", b: "data-analyst-agent", kind: "builds-on", why: "The trajectory suite can evaluate the data analyst agent." },
  { a: "agent-trajectory-evals", b: "eval-harness-ci-gate", kind: "builds-on", why: "A smoke subset of agent evals runs in the CI gate." },
  { a: "agentic-context-engineering", b: "grounded-rag-abstention", kind: "builds-on", why: "The grounded RAG app is the classic baseline." },
  { a: "rl-search-agent", b: "agentic-context-engineering", kind: "builds-on", why: "The RL-trained model can serve as the retriever agent." },
  { a: "rl-search-agent", b: "grpo-verifiable-rewards", kind: "builds-on", why: "Both use GRPO; this one adds multi-turn tool use." },
  { a: "disaggregated-llm-serving", b: "llm-inference-optimization", kind: "builds-on", why: "Fleet-level routing on top of single-server tuning." },
  { a: "event-driven-ai-pipeline", b: "document-extraction-pipeline", kind: "builds-on", why: "The pipeline wraps the extraction logic in services." },
  { a: "ai-api-platform", b: "ai-gateway-routing-caching", kind: "builds-on", why: "The platform adds tenants, limits and billing in front of the model gateway." },
  { a: "durable-agent-workflows", b: "a2a-agent-network", kind: "builds-on", why: "A durable workflow can be exposed as an A2A agent." },
  { a: "modular-monolith-to-microservices", b: "event-driven-ai-pipeline", kind: "builds-on", why: "Both apply outbox and event patterns; the web app is the general case." },
  { a: "x402-agent-payments", b: "mcp-server-open-data", kind: "builds-on", why: "The open-data MCP server becomes a pay-per-call API." },
  { a: "x402-agent-payments", b: "smart-account-dapp", kind: "builds-on", why: "Scoped smart-account session keys cap what the agent can spend." },
  { a: "x402-agent-payments", b: "ai-api-platform", kind: "builds-on", why: "The platform can offer x402 next to API keys." },
  { a: "onchain-analytics-pipeline", b: "x402-agent-payments", kind: "builds-on", why: "The pipeline analyses agent micropayment flows." },
  { a: "generative-ui-web-app", b: "server-first-rendering-benchmark", kind: "builds-on", why: "Generative UI relies on the server-first streaming patterns benchmarked there." },
  { a: "local-first-collab-app", b: "on-device-edge-ai", kind: "builds-on", why: "On-device models give the local-first app offline AI features." },

  { a: "grounded-rag-abstention", b: "visual-document-rag", kind: "alternative", why: "Same roadmap slot: advanced RAG + evals." },
  { a: "data-analyst-agent", b: "multi-agent-research-team", kind: "alternative", why: "Same roadmap slot: agent + MCP." },
  { a: "data-analyst-agent", b: "a2a-agent-network", kind: "alternative", why: "Same roadmap slot: agent + MCP." },
  { a: "domain-slm-lora", b: "grpo-verifiable-rewards", kind: "alternative", why: "Same roadmap slot: fine-tuning a small model." },
  { a: "causal-inference-uplift", b: "timeseries-foundation-forecasting", kind: "alternative", why: "Same roadmap slot: strong classic DS." },
  { a: "production-ml-pipeline", b: "recommender-system-e2e", kind: "alternative", why: "Same roadmap slot: MLOps / deployed product." },
  { a: "server-first-rendering-benchmark", b: "local-first-collab-app", kind: "alternative", why: "Same roadmap slot: frontend & performance (Web track)." },
];

export const connectionsOf = (slug: string) =>
  connections
    .filter((c) => c.a === slug || c.b === slug)
    .map((c) => ({ other: c.a === slug ? c.b : c.a, kind: c.kind, why: c.why }));
