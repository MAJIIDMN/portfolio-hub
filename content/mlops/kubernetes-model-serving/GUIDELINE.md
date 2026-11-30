# Kubernetes Model Serving Platform (GitOps + Autoscaling + Canary)

**Level:** ⭐⭐⭐ · **Role:** ML Engineer / ML Platform · **Estimate:** 4 weeks

Build a small **model-serving platform on Kubernetes** (local with kind/k3d is fine): models are deployed through **GitOps** (commit → ArgoCD sync), **autoscaled** by load (including scale-to-zero), and released with an **automatic canary** that rolls itself back if metrics degrade. Serve a tabular model from `production-ml-pipeline` and one small LLM.

## Why it matters
- Many MLE/ML Platform job posts require Kubernetes. This proves you can deploy models safely and repeatably, not just `docker run`.
- Progressive delivery (canary + automatic analysis) is a mature-team practice rarely seen in portfolios.

## Skills demonstrated
Kubernetes (Deployment, Service, HPA), KServe or Ray Serve, GitOps (ArgoCD), Helm/Kustomize, autoscaling (HPA/KEDA/Knative), progressive delivery (Argo Rollouts), observability (Prometheus/Grafana), Infrastructure as Code.

## Scope
**MVP**
- A local cluster (kind/k3d) with ArgoCD, Prometheus and Grafana.
- Serving with KServe (InferenceService) or Ray Serve; at least 2 models:
  - a tabular model (sklearn/LightGBM) from an MLflow registry,
  - a small LLM/embedding model (CPU-friendly, or GPU if available).
- A GitOps repo: changing the model version in the manifest → ArgoCD syncs automatically.
- Autoscaling by concurrency/RPS; test with a load generator.
- A canary with Argo Rollouts: 10% → 50% → 100%, with Prometheus-based analysis (error rate, latency or a business metric). Automatic rollback on failure.
- Demo: release a **deliberately broken** model version and show the automatic rollback.

**Stretch**
- Shadow deployment: the new version receives a copy of traffic without answering users; compare predictions.
- Terraform to create a cloud cluster (GKE/EKS) with GPU nodes.
- Scale-to-zero (Knative/KEDA) and measure cold start.
- Model A/B tests with traffic splitting + statistical analysis.

## Architecture
```
Git repo (manifests) ──► ArgoCD ──► Kubernetes cluster
                                    ├─ KServe / Ray Serve (model v1, v2)
                                    ├─ Argo Rollouts (canary + AnalysisTemplate)
                                    ├─ HPA / KEDA (autoscaling)
                                    └─ Prometheus ──► Grafana / analysis
Load generator ──► Ingress ──► model
```

## Tech stack
kind/k3d, Helm/Kustomize, ArgoCD, Argo Rollouts, KServe or Ray Serve (or BentoML), KEDA/Knative, Prometheus + Grafana, MLflow (registry), k6/Locust, (optional) Terraform.

## Milestones
1. **Week 1:** Cluster + ArgoCD + observability; deploy the first model via GitOps.
2. **Week 2:** Second model; autoscaling + load test.
3. **Week 3:** Canary + analysis + automatic rollback; broken-model demo.
4. **Week 4:** Shadow/A-B (stretch), runbook documentation, walkthrough video.

## Evaluation
| Metric | Notes |
|---|---|
| Deploy lead time | Commit → new model version serving 100% of traffic |
| Time-to-rollback | Broken model detected → rollback complete |
| Errors that "leak" to users during a bad canary | % of requests affected |
| Autoscaling | Scale-out time, p95 latency during spikes, cold start |
| Resource utilization | Replicas vs load |

## Special deliverables
- `docs/RUNBOOK.md`: how to deploy, roll back manually, common debugging.
- An architecture diagram + a demo video of the automatic rollback.

## Common pitfalls
- Over-engineering: so many components that none runs stably. Prioritize GitOps → canary → rollback.
- Secrets in the GitOps repo; use Sealed Secrets/External Secrets.
- A wrong readiness probe lets traffic in before the model has loaded.

## Open-source angle
- Publish the platform as a reusable "starter" repo (`make cluster && make bootstrap`) others can fork.
- Contribute docs, examples or bug fixes to KServe, Argo Rollouts, KEDA or ArgoCD.
- Write the runbook as a public tutorial.

## How to present it
- **CV:** "Built a serving platform on Kubernetes (KServe, ArgoCD, Argo Rollouts); model deploys via GitOps in < 5 min, canary auto-rolls-back a broken version in 3 min with < 2% of requests affected."

## References
- KServe, Ray Serve, ArgoCD, Argo Rollouts, KEDA documentation
- *Kubernetes Patterns* (Ibryam & Huß)
- Google SRE Workbook (canarying releases chapter)
