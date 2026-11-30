# ☸️ Kubernetes Model Serving Platform

> Deploy models through GitOps, autoscale with load, and release with a canary that rolls back automatically when metrics degrade.

▶️ [Video: automatic rollback of a broken model](docs/demo.mp4)

## Results
| Metric | Value |
|---|---|
| Deploy lead time (commit → 100% traffic) | |
| Time-to-rollback (broken model) | |
| Requests affected during a bad canary | |
| Scale-out 1 → N replicas | |

## Components
| Function | Tool |
|---|---|
| Cluster | kind / k3d |
| GitOps | ArgoCD |
| Serving | KServe |
| Progressive delivery | Argo Rollouts |
| Autoscaling | HPA / KEDA |
| Observability | Prometheus + Grafana |

## Run
```bash
make cluster      # kind + addons
make bootstrap    # ArgoCD + app-of-apps
make load         # load test
make break-model  # release a broken version, watch the rollback
```
Runbook: [docs/RUNBOOK.md](docs/RUNBOOK.md)
