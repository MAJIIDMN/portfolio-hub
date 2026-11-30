# LLM Observability & Monitoring Dashboard

**Level:** ⭐⭐ · **Role:** ML Engineer / AI Engineer · **Estimate:** 2–3 weeks

Add production-grade observability to an LLM application (use your RAG/agent project): per-request tracing, latency/cost/token metrics, online hallucination detection, user-query drift and alerts. Simulated with a load generator that mimics real traffic, including deliberate incidents.

## Why it matters
- "How do you monitor a model in production?" is a must-answer MLE/AIE interview question.
- It shows you think about systems after deployment, not just up to the demo.

## Skills demonstrated
OpenTelemetry/tracing, operational metrics, online evaluation (sampling + judge), drift detection on embeddings/topics, alerting, dashboards, incident simulation.

## Scope
**MVP**
- Instrument the app with Langfuse or Arize Phoenix (self-hosted via Docker).
- Metrics: p50/p95 latency per stage (retrieval, LLM), tokens in/out, cost, error rate, abstain rate.
- Online eval: sample 5–10% of traffic → a faithfulness judge → a score time series.
- A load generator: replay questions from the eval set plus variations.
- A dashboard (Grafana or Streamlit) + 3 alerts (latency, error rate, faithfulness score drop).

**Stretch**
- Topic drift: cluster question embeddings daily; detect new topics the documents do not cover.
- Incident simulation: swap in a weaker model or corrupt the index, show the dashboard catching it, and write a postmortem.
- User feedback (👍/👎) correlated with judge scores.

## Architecture
```
Load generator ─► App (RAG/agent) ──OTel/SDK──► Langfuse/Phoenix
                                     └─metrics─► Prometheus ─► Grafana + alerts
             sampled traces ─► online judge ─► quality score ─► dashboard
             query embeddings ─► drift job (daily) ─► new-topic report
```

## Tech stack
Langfuse/Phoenix, OpenTelemetry, Prometheus + Grafana, Docker Compose, Evidently (drift), BERTopic/HDBSCAN (topic clustering).

## Milestones
1. **Week 1:** Tracing + basic metrics + load generator.
2. **Week 2:** Online eval + dashboard + alerts.
3. **Week 3:** Drift + incident simulation + postmortem.

## Evaluation
| Metric | Notes |
|---|---|
| Time-to-detect simulated incidents | Minutes until an alert fires |
| Instrumentation overhead | Added latency |
| Correlation of judge score vs user feedback | Validity of online eval |

## Common pitfalls
- Logging PII in traces; mask it.
- Running the online judge on 100% of traffic, doubling cost.
- A dashboard full of charts with no clear SLOs or alerts.

## Open-source angle
- Publish the dashboards as importable Grafana JSON and a Docker Compose "starter kit".
- Contribute integrations, docs or bug fixes to Langfuse, Phoenix or OpenTelemetry GenAI conventions.
- Share the incident postmortems as a public learning resource.

## How to present it
- **CV:** "Designed observability for a RAG app (Langfuse + Grafana) with online eval on 5% of traffic; detected a simulated model degradation in < 10 minutes."
- Include the simulated incident's **postmortem** in the repo.

## References
- Langfuse, Arize Phoenix and OpenTelemetry GenAI semantic conventions documentation
- Evidently AI docs
- Google SRE Book (SLO and postmortem chapters)
