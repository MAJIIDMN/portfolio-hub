# Production ML Pipeline (End-to-End MLOps)

**Level:** ⭐⭐ · **Role:** ML Engineer · **Estimate:** 3–4 weeks

Take one simple tabular ML problem (for example **customer churn**, **credit scoring** or **delivery-time estimation**) and build the **entire production lifecycle**: scheduled data ingest → feature pipeline → training + tracking → model registry → serving → drift monitoring → automated retraining. The model is intentionally simple; the **system** is the star.

## Why it matters
- The main difference between an ML Engineer and a Data Scientist is taking a model to production and keeping it healthy.
- It is easy to show in MLOps system-design interviews.

## Skills demonstrated
Pipeline orchestration, data validation, a feature store, experiment tracking, model registry & promotion, CI/CD for ML, containerization, serving (batch & online), drift monitoring, retraining triggers.

## Scope
**MVP**
- Data: a public churn/credit dataset, simulated as a daily feed (split by date) **with injected drift** in a given period.
- Pipeline (Prefect/Airflow/Dagster):
  1. Daily ingest → data validation (Pandera/Great Expectations)
  2. Feature pipeline → Feast (offline + online store)
  3. Training (LightGBM/XGBoost) → MLflow tracking + registry
  4. Evaluate vs the production model → automatic promotion if better
- FastAPI serving (online) + batch scoring.
- Evidently monitoring: data drift, prediction drift, performance when labels arrive.
- Automatic retraining when drift exceeds a threshold.
- Everything runs with `docker compose up`.

**Stretch**
- Deploy to a cloud (GCP Cloud Run/AWS) with Terraform.
- Shadow deployment / canary.
- Explainability (SHAP) per prediction in the API.
- Fairness checks on sensitive attributes (for credit scoring).

## Architecture
```
Daily data source ─► Ingest + validate ─► Feature pipeline ─► Feast (offline/online)
                                                         │
                     Training ─► MLflow (tracking + registry) ─► evaluation gate ─► promote
                                                         │
          FastAPI serving ◄── "Production" model ◄──────┘
                │ log predictions
                ▼
          Evidently monitoring ─► drift > threshold? ─► trigger retraining (orchestrator)
```

## Tech stack
Prefect or Airflow/Dagster, Pandera/Great Expectations, Feast, MLflow, LightGBM, FastAPI, Evidently, Postgres, Docker Compose, GitHub Actions, (optional) Terraform.

## Milestones
1. **Week 1:** Simulated daily data + validation + training + MLflow.
2. **Week 2:** Feast + serving + CI.
3. **Week 3:** Monitoring + automatic retraining + drift scenario.
4. **Week 4:** Documentation, diagrams, walkthrough video, (optional) cloud deploy.

## Evaluation
| Metric | Notes |
|---|---|
| Model performance before/after drift and after retraining | Proof the system works |
| Time-to-detect drift | From injected drift to detection |
| Serving latency p95 | Operations |
| Reproducibility | The model can be retrained identically from a commit + data version |

## Common pitfalls
- Training–serving skew (features computed differently); a feature store prevents it, so demonstrate that.
- Over-engineering: so many tools that nothing finishes. Prioritize a working end-to-end flow.
- No drift scenario, so monitoring is never proven.

## Open-source angle
- Make it a **template repository** ("cookiecutter for a production ML pipeline") that others can fork.
- Contribute a doc fix, example or integration to Feast, Evidently, MLflow or Prefect.
- Write up the drift scenario as a reproducible tutorial.

## How to present it
- **CV:** "Built an end-to-end MLOps pipeline (Prefect, Feast, MLflow, Evidently) with automatic retraining; injected drift detected within 1 day and retraining restored AUC from X to Y."

## References
- *Designing Machine Learning Systems* (Chip Huyen)
- Made With ML (Goku Mohandas)
- Feast, MLflow, Evidently, Prefect documentation
