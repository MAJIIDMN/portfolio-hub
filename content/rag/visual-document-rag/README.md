# 📄 Visual Document RAG

> Question answering over table- and chart-heavy PDFs, using **page-image** retrieval (ColQwen) instead of OCR.

![demo](docs/images/demo.gif)

## Results
| Pipeline | Recall@5 (text) | Recall@5 (table) | Recall@5 (chart) | Answer acc. | p95 latency |
|---|---|---|---|---|---|
| OCR + text RAG (baseline) | – | – | – | – | – |
| ColQwen + VLM | – | – | – | – | – |

## Architecture
<!-- diagram -->

## Quickstart
```bash
uv sync
cp .env.example .env
make data      # download & render PDFs
make index     # embed pages into Qdrant
make eval      # run evaluation
make serve     # demo UI
```

## Limitations
- 

## Stack
ColQwen2 · Qdrant · Qwen-VL · FastAPI · Streamlit

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Good first issues are labeled.
