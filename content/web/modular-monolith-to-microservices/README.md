# 🧱 From Modular Monolith to Microservices

> One web app evolved in three stages (monolith, modular monolith, microservices via strangler fig), with the same tests and load test at every step.

## Results
| Stage | p95 checkout | Throughput | Deployables | Infra cost/month | Downtime during change |
|---|---|---|---|---|---|
| Monolith | | | 1 | | – |
| Modular monolith | | | 1 | | |
| Microservices | | | | | |

Branches: `stage-1-monolith` · `stage-2-modular` · `stage-3-microservices`

## Quickstart
```bash
git checkout stage-3-microservices
docker compose up --build && make e2e && make load
```
