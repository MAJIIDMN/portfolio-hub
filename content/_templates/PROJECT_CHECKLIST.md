# Project Checklist: Definition of "Done"

## Problem & scope
- [ ] Short PRD exists (problem, users, success metrics, out-of-scope)
- [ ] A simple baseline is defined before the complex solution

## Code
- [ ] Clean repo structure (see `REPO_STRUCTURE.md`)
- [ ] Dependencies locked (`uv.lock` / pinned `requirements.txt`)
- [ ] `.env.example` provided, no secrets in the repo (check git history too)
- [ ] Lint + format (ruff) and type hints on core modules
- [ ] Unit tests for core logic; at least one end-to-end test
- [ ] CI (GitHub Actions) runs lint + tests

## Data & licenses
- [ ] Data sources and their licenses recorded
- [ ] Script to download/prepare data (raw data is not committed)
- [ ] Clear data split, no leakage
- [ ] Model/API terms of service checked for your use (especially redistribution and training on outputs)

## Evaluation
- [ ] Primary and secondary metrics (latency, cost) are measured
- [ ] Compared against at least one baseline
- [ ] Results reproducible with one command (`make eval`)
- [ ] Error analysis: example failures + suspected causes

## Deploy & demo
- [ ] Hosted demo OR `docker compose up` works cleanly
- [ ] 1–2 minute demo video/GIF in the README
- [ ] Architecture diagram in the README

## Open source
- [ ] OSI-approved license file (MIT / Apache-2.0 unless a dependency forces otherwise)
- [ ] `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, issue and PR templates
- [ ] A few `good first issue` tickets written for newcomers
- [ ] Tagged release with a changelog (and a package, dataset or model card where relevant)

## Communication
- [ ] README: problem → solution → results (numbers) → how to run → limitations
- [ ] Case study / blog post written
- [ ] 2–3 CV bullets written (see `CV_BULLETS.md`)
- [ ] Repo pinned on your GitHub profile
