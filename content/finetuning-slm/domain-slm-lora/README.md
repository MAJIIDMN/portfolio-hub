# 🛍️ Domain SLM: Fine-Tuned Customer Support Model

> A small language model for a specific domain: QLoRA → AWQ 4-bit → vLLM, compared against prompting a large model and RAG.

🤗 Model: `<hf-link>` · 🚀 Demo: `<space-link>`

## Results
| System | Domain score | General benchmark | Latency p95 | Cost/1M tokens |
|---|---|---|---|---|
| Base model | | | | |
| Large model (prompting) | | – | | |
| Fine-tuned (FP16) | | | | |
| Fine-tuned (AWQ 4-bit) | | | | |
| Fine-tuned + RAG | | | | |

## Serving
```bash
vllm serve <hf-repo> --quantization awq
curl localhost:8000/v1/chat/completions -d '{...}'
```

## Reproduce
```bash
uv sync && make data && make train && make eval && make quantize && make serve
```
