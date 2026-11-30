# ⚙️ Production ML Pipeline

> A full MLOps lifecycle: ingest → validate → features → train → registry → serve → monitor drift → retrain automatically.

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
