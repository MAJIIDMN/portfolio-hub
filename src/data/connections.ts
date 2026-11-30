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

  { a: "grounded-rag-abstention", b: "visual-document-rag", kind: "alternative", why: "Same roadmap slot: advanced RAG + evals." },
  { a: "data-analyst-agent", b: "multi-agent-research-team", kind: "alternative", why: "Same roadmap slot: agent + MCP." },
  { a: "domain-slm-lora", b: "grpo-verifiable-rewards", kind: "alternative", why: "Same roadmap slot: fine-tuning a small model." },
  { a: "causal-inference-uplift", b: "timeseries-foundation-forecasting", kind: "alternative", why: "Same roadmap slot: strong classic DS." },
  { a: "production-ml-pipeline", b: "recommender-system-e2e", kind: "alternative", why: "Same roadmap slot: MLOps / deployed product." },
];

export const connectionsOf = (slug: string) =>
  connections
    .filter((c) => c.a === slug || c.b === slug)
    .map((c) => ({ other: c.a === slug ? c.b : c.a, kind: c.kind, why: c.why }));
