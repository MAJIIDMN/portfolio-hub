# 🧾 Document Extraction Pipeline

> Documents (receipts, invoices, forms) become validated JSON, with per-field accuracy and human review for doubtful cases.

![demo](docs/images/demo.gif)

## Results
| Approach | Field F1 | Doc exact match | STP rate @99% | Cost/doc | Latency |
|---|---|---|---|---|---|
| OCR + LLM | | | | | |
| Direct VLM | | | | | |

### Per field (best approach)
| Field | Precision | Recall |
|---|---|---|
| total | | |
| date | | |
| line_items | | |

## Run
```bash
docker compose up -d && make eval && make serve
```
