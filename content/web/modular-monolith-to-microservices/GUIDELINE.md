# From Modular Monolith to Microservices

**Level:** ⭐⭐⭐ · **Role:** Full-stack / Backend Engineer · **Estimate:** 4 weeks

Build a realistic web application (e.g. an online course marketplace with catalog, orders, payments and an AI recommendation feature) **three times along one evolution path**: a classic monolith, a **modular monolith** with enforced module boundaries, and finally **microservices** extracted with the **strangler fig** pattern, all while the app keeps serving traffic. The key question: **at what point does splitting a system pay off, and what does each step cost in latency, complexity and operations?**

## Why it matters
- "Monolith or microservices?" is the most common system-design discussion in web interviews, and most people answer from opinion, not measurement.
- Many teams in 2026 are consolidating back into modular monoliths after over-splitting. Showing both directions with data is a mature engineering story.
- The migration itself (strangler fig, data ownership, dual writes) is where real-world skill shows.

## Skills demonstrated
Domain-driven design (bounded contexts), modular monolith with enforced boundaries (architecture tests), strangler fig migration behind a reverse proxy, database-per-service and data migration, synchronous (REST/gRPC) vs asynchronous (events) integration, transactional outbox, contract tests, distributed tracing, load testing, ADRs.

## Scope
**MVP**
- **Stage 1 – monolith:** one deployable app with one database; feature-complete for the core flows (browse, buy, pay, review).
- **Stage 2 – modular monolith:** split into modules (catalog, ordering, payments, identity, recommendations) with explicit public interfaces; boundaries enforced by architecture tests (ArchUnit, `import-linter`, `dependency-cruiser` or Spring Modulith-style checks); each module owns its tables.
- **Stage 3 – microservices:** extract 2–3 modules (e.g. payments and recommendations first) using the strangler fig pattern behind a gateway; events with an outbox for cross-service consistency.
- The same k6 load test and the same end-to-end test suite run against every stage.
- One ADR per decision (why this boundary, why sync vs async, why extract this module first).

**Stretch**
- Zero-downtime cut-over: dark launching and traffic shadowing for an extracted service.
- A saga for checkout across ordering and payments with compensation.
- **Reverse migration:** merge two over-split services back and measure the gain.
- Deploy on Kubernetes with per-service CI/CD and canary releases.

## Architecture
```
Stage 1        Stage 2                         Stage 3
┌───────┐      ┌──────────────────────┐        Gateway ─┬─► Monolith core (catalog, ordering, identity)
│  App  │ ──►  │ catalog │ ordering   │  ──►            ├─► payments service   ─┐
│  + DB │      │ payments│ identity   │                 └─► recommender service ─┴─ events (outbox → broker)
└───────┘      │ recs    │ (own tables)│
               └──────────────────────┘
          same e2e tests · same k6 load test · OpenTelemetry at every stage
```

## Tech stack
One mainstream backend stack (e.g. TypeScript/NestJS, Java/Spring Boot + Spring Modulith, Go, or Python/Django), PostgreSQL, Redpanda/NATS, Envoy/Traefik as gateway, OpenTelemetry + Jaeger, Pact for contract tests, k6, Docker Compose, Kubernetes (stretch), Playwright for e2e.

## Milestones
1. **Week 1:** Monolith, e2e suite, load test, baseline numbers.
2. **Week 2:** Modular monolith with enforced boundaries and module-owned data.
3. **Week 3:** Extract the first service (strangler fig), events + outbox, tracing.
4. **Week 4:** Second extraction or saga, comparison report, ADRs, demo.

## Evaluation
| Metric | Notes |
|---|---|
| p50/p95 latency of key flows | Per stage |
| Throughput at saturation | Per stage, same hardware budget |
| Deploy lead time / blast radius | Time to ship a change to one module; what breaks when one part fails |
| Operational cost | Number of deployables, infra cost/month, on-call surface |
| Boundary violations | Architecture test failures over time |
| Downtime during migration | Target: zero |

## Common pitfalls
- A "distributed monolith": services that must deploy together or share a database.
- Extracting by technical layer (API service, DB service) instead of by business capability.
- No baseline, so you cannot prove the split helped.
- Dual writes without an outbox.

## Open-source angle
- Publish the three stages as tagged branches: a teaching reference others can study.
- Contribute examples to the boundary-checking or contract-testing tool you used.
- Write the blog post "Monolith → modular monolith → microservices: the numbers".

## How to present it
- **CV:** "Migrated a web app from monolith to modular monolith to microservices with the strangler fig pattern and zero downtime; measured +X ms p95 and Y× deploy frequency per service; documented every boundary in ADRs."

## References
- Sam Newman, *Monolith to Microservices*; Martin Fowler, "StranglerFigApplication" and "MonolithFirst"
- Chris Richardson, microservices.io patterns (outbox, saga, database per service)
- Spring Modulith / `import-linter` / `dependency-cruiser` documentation
- Related: `ai-microservices/event-driven-ai-pipeline`, `ai-microservices/ai-api-platform`
