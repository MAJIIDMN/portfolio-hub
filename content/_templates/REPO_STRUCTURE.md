# Standard Repo Structure

```
project-name/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── pyproject.toml          # uv / poetry
├── uv.lock
├── Makefile                # make setup | data | train | eval | serve | test
├── .env.example
├── .github/
│   ├── workflows/ci.yml
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── docker-compose.yml
├── Dockerfile
├── configs/                # YAML experiment configs
├── data/                   # .gitignored; README on how to obtain data
├── docs/
│   ├── PRD.md
│   ├── EXPERIMENT_LOG.md
│   ├── EVAL_REPORT.md
│   ├── adr/
│   └── images/             # diagrams, screenshots, demo GIFs
├── notebooks/              # exploration only; final logic moves to src/
├── src/project_name/
├── evals/                  # eval datasets + eval scripts
├── app/                    # UI/API (FastAPI, Streamlit, Gradio)
└── tests/
```

## Recommended baseline tooling
- **Env & deps:** `uv`
- **Lint/format:** `ruff`
- **Tests:** `pytest`
- **Config:** `pydantic-settings` or Hydra
- **Experiment tracking:** MLflow or Weights & Biases
- **API:** FastAPI · **Demo UI:** Streamlit/Gradio
- **Containers:** Docker + docker compose
- **CI:** GitHub Actions
