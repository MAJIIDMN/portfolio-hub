# 🧠 Agentic Retrieval & Context Engineering

> Classic RAG vs an agentic retriever with an explicit context manager (write, select, compress, isolate), compared on accuracy, faithfulness and tokens.

## Results
| System | Multi-hop F1 | Faithfulness | Abstention F1 | Tokens/answer | p95 latency |
|---|---|---|---|---|---|
| Classic hybrid RAG | | | | | |
| Agentic retriever | | | | | |
| Agentic + context manager | | | | | |
| Adaptive router | | | | | |

## Quickstart
```bash
uv sync && cp .env.example .env
make data && make eval SYSTEM=agentic_ctx
```
