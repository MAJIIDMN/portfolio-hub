# 🔄 Local-First Collaborative App

> A collaborative board that works offline, syncs in the background and merges concurrent edits with CRDTs, compared with a classic REST version.

## Results
| Version | p95 interaction (3G) | Works offline | Convergence (N scenarios) | Sync after reconnect |
|---|---|---|---|---|
| REST baseline | | ❌ | – | – |
| Local-first | | ✅ | | |

## Quickstart
```bash
pnpm install && docker compose up -d && pnpm dev
```
