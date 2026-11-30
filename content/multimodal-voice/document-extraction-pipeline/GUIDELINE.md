# Intelligent Document Extraction Pipeline

**Level:** ⭐⭐ · **Role:** AI Engineer / Data Scientist · **Estimate:** 3 weeks

A pipeline that turns semi-structured documents (invoices, receipts, forms) into **validated structured JSON**, with **per-field accuracy**, confidence scores and a human review queue for doubtful cases.

> Do not use real people's identity documents. Use public datasets or synthetic documents.

## Why it matters
- Intelligent Document Processing is one of the AI use cases with the clearest ROI (accounting, insurance, logistics).
- It shows structured output, validation, precise evaluation and human-in-the-loop design.

## Skills demonstrated
Document parsing (OCR/layout), VLM extraction, structured output (Pydantic), business-rule validation, confidence estimation, per-field evaluation, routing to humans, cost comparison.

## Scope
**MVP**
- Datasets: **CORD** (receipts), **SROIE** (receipts), **FUNSD** (forms), or synthetic invoices you generate.
- A Pydantic schema per document type (e.g. `Invoice`: number, date, vendor, line_items[], subtotal, tax, total).
- Compare three approaches:
  1. OCR (PaddleOCR/Tesseract/Docling) + a text LLM,
  2. A VLM directly from the image,
  3. A document-specific model (e.g. Donut) if time allows.
- Rule validation: `sum(line_items) == subtotal`, date formats, tax-ID format checks, etc.
- Confidence → low-confidence documents go to a review queue (simple UI).

**Stretch**
- Automatic document-type classification before extraction.
- Fine-tune a small VLM for extraction and compare cost.
- Batch API for cheaper cost; measure throughput.
- Multilingual documents (receipts in several languages and scripts).

## Architecture
```
Upload ─► classify type ─► extract (OCR+LLM | VLM) ─► Pydantic validate ─► rule checks
                                                                  │
                                      high confidence ─► JSON / DB │ low ─► review queue (UI)
```

## Tech stack
Docling / PaddleOCR, a VLM (local Qwen-VL or an API), Pydantic + `instructor`, FastAPI, Postgres, Streamlit (review UI), Celery/RQ (queue, optional).

## Milestones
1. **Week 1:** Dataset + schema + per-field metrics + OCR+LLM baseline.
2. **Week 2:** VLM approach + rule validation + confidence.
3. **Week 3:** Review queue, cost analysis, report.

## Evaluation
| Metric | Notes |
|---|---|
| Field-level precision/recall/F1 | Per field, not just the average |
| Document-level exact match | All fields correct |
| Straight-through processing rate | % of documents passing without human review at a target accuracy |
| Cost & latency per document | Per approach |

Key visual: an **accuracy vs % automation curve** (how many documents can pass automatically at 99% accuracy).

## Common pitfalls
- Measuring only the average; key fields (total, date) can be much worse.
- Inconsistent normalization of numbers/dates when comparing with ground truth.
- Using real personal documents.

## Open-source angle
- Release the schema definitions and evaluation harness so others can add document types.
- Publish a synthetic multilingual invoice generator and dataset.
- Contribute fixes or benchmarks to Docling, `instructor` or the dataset repos.

## How to present it
- **CV:** "Built a receipt/invoice extraction pipeline (VLM + Pydantic validation); field-F1 X%, Y% of documents processed automatically at 99% accuracy with the rest routed to human review."

## References
- CORD, SROIE, FUNSD, DocVQA datasets
- Docling, instructor documentation
