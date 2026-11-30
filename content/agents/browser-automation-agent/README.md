# 🌐 Browser Agent

> An agent that completes multi-step web tasks with Playwright, with recovery and human confirmation for sensitive actions.

![trajectory](docs/images/trajectory.gif)

## Results (N tasks)
| Observation | Success rate | Avg steps | Recovery rate | Cost/task |
|---|---|---|---|---|
| DOM / a11y tree | | | | |
| Screenshot | | | | |
| Combined | | | | |

## Security
| Test | Without mitigation | With mitigation |
|---|---|---|
| Prompt injection on pages | | |

## Quickstart
```bash
docker compose up -d && uv sync && playwright install chromium && make eval
```
