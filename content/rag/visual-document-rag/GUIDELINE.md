# Visual Document RAG (ColPali-style)

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 4–5 weeks

A question-answering system over visually rich PDFs (tables, charts, scans), for example public company annual reports or scientific papers. Pages are embedded as **images** with a vision-language retrieval model (ColPali/ColQwen) instead of relying on OCR text, and the result is compared against an OCR + text-RAG pipeline.

## Why it matters
- Real enterprise documents are rarely clean text. OCR pipelines often mangle tables and drop charts.
- Late-interaction retrieval over page images is a rising technique that few junior portfolios show.
- It exercises multimodal retrieval, evaluation and trade-off analysis in one project.

## Skills demonstrated
Multimodal retrieval, late interaction (multi-vector), vision-language models, multi-vector vector DBs, retrieval evaluation, cost/accuracy trade-offs (index cost vs accuracy).

## Scope
**MVP**
- Ingest 50–200 PDFs → render each page to an image → embed with ColPali/ColQwen.
- Retrieve top-k pages → a VLM (Qwen-VL, Claude, GPT, Gemini) answers by looking at the page images.
- Answers include citations (file name + page number) and page thumbnails.
- Baseline: OCR (Docling/PyMuPDF) → text chunks → text embeddings → LLM.

**Stretch**
- Hybrid: fuse visual and text scores.
- Token pooling / quantization of multi-vectors to cut storage; measure the recall impact.
- Highlight regions on the page (patch-level similarity maps).

## Architecture
```
PDF ──► render pages (pdf2image) ──► ColQwen embed (multi-vector) ──► Qdrant (multivector)
                                                                            │
Query ──► ColQwen query embed ──► MaxSim retrieval top-k pages ─────────────┘
                                        │
                                        ▼
                    VLM (page images + question) ──► answer + page citations
```

## Tech stack
- Embeddings: `colpali-engine` (ColPali / ColQwen2)
- Vector DB: Qdrant (multivector + MaxSim) or Vespa
- VLM: Qwen2.5-VL / Qwen3-VL (local) or an API (Claude/GPT/Gemini)
- OCR baseline: Docling or PyMuPDF
- UI: Streamlit/Gradio · API: FastAPI

## Data
- Public filings and reports with clear reuse terms: SEC EDGAR 10-K filings, EU institution reports, open-access papers (arXiv, PubMed Central OA).
- Public benchmark for sanity checks: **ViDoRe** (Visual Document Retrieval Benchmark).
- Build your own **eval set** of 100–200 questions labeled with the answer page, balanced across text, table and chart answers.

## Milestones
1. **Week 1:** Reproduce ColPali results on a ViDoRe subset; understand MaxSim.
2. **Week 2:** PDF ingest pipeline + Qdrant; OCR-RAG baseline.
3. **Week 3:** Build the eval set (page annotation); measure retrieval for both pipelines.
4. **Week 4:** Add VLM generation + citations; measure answer accuracy.
5. **Week 5:** Optimize (pooling/quantization), UI, docs, demo video.

## Evaluation
| Metric | Notes | Indicative target |
|---|---|---|
| Recall@1/@5, nDCG@5 (page level) | Retrieval quality | ColPali > OCR baseline, especially on table/chart questions |
| Answer accuracy | Exact/semantic match or LLM judge + manual spot-check | Report per question type |
| Index latency per page | Ingest cost | Report |
| Storage per page | Multi-vector trade-off | Report before/after pooling |

Required: a **breakdown by content type** (text / table / chart). That is the story of this project.

## Deliverables
- Repo + README with the ColPali vs OCR-RAG comparison table
- Eval set (if document licenses allow) or a script to rebuild it
- Demo UI showing source page thumbnails
- `EVAL_REPORT.md`, `EXPERIMENT_LOG.md`, one ADR (vector DB choice)

## Common pitfalls
- GPU memory: ColQwen needs a GPU; use small batches or Colab/Kaggle for indexing.
- Multi-vector storage is large (hundreds of vectors per page); measure it.
- An eval set of text-only questions hides the visual advantage.
- Sending too many high-resolution pages to the VLM blows up cost and latency.

## Open-source angle
- Release the eval set and annotation script as a Hugging Face dataset (check document licenses).
- Contribute an example, bug fix or doc improvement to `colpali-engine` or the Qdrant client.
- Publish the pipeline as an installable package or a reusable Space.

## How to present it
- **CV:** "Built visual-document RAG over N financial reports with ColQwen + Qdrant multivector; recall@5 on table/chart questions rose from X → Y versus an OCR pipeline."
- **Interview:** explain late interaction vs single-vector retrieval, and when OCR-RAG is actually better (pure-text documents, lower cost).

## References
- ColPali paper (Faysse et al., 2024) and the `illuin-tech/colpali` repo
- Qdrant docs: multivector & MaxSim
- ViDoRe benchmark on Hugging Face
