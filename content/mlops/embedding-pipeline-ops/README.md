# 🗂️ Embedding Pipeline Ops

> Incremental ingest, correct deletion, blue-green zero-downtime re-indexing, and embedding-model migration behind an eval gate.

## Results
| Metric | Full re-index | Incremental |
|---|---|---|
| Daily time | | |
| Daily embedding cost | | |

| Model migration | Recall@5 | Index memory | Downtime |
|---|---|---|---|
| Old model | | | – |
| New model | | | 0 |

## Run
```bash
docker compose up -d
make simulate-day   # add/modify/delete documents
make sync           # incremental pipeline
make reindex MODEL=bge-m3 && make switch   # blue-green with eval gate
```
