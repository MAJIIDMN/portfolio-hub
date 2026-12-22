# ⚙️ Production ML Pipeline

> A full MLOps lifecycle: ingest → validate → features → train → registry → serve → monitor drift → retrain automatically.

> **Built:** [production-ml-pipeline](https://github.com/MAJIIDMN/production-ml-pipeline) replays 60 days of a credit-default feed with injected drift: the alarm fires on the first drifted day and gated retraining brings ROC AUC from 0.577 to 0.728 (0.572 without retraining). It runs on [tabkit](https://github.com/MAJIIDMN/tabkit).

![architecture](docs/images/architecture.png)

## Drift scenario
| Phase | AUC | Drift score | Action |
|---|---|---|---|
| Normal | | | – |
| Drift injected | | | alert |
| After retraining | | | promote |

## Components
| Function | Tool |
|---|---|
| Orchestration | Prefect |
| Data validation | Pandera |
| Feature store | Feast |
| Tracking/registry | MLflow |
| Serving | FastAPI |
| Monitoring | Evidently |

## Run
```bash
docker compose up -d
make simulate DAYS=90   # run the daily simulation including drift
```
