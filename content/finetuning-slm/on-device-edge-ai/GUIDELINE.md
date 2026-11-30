# On-Device / Edge AI

**Level:** ⭐⭐ · **Role:** ML Engineer · **Estimate:** 2–3 weeks

Run AI models **entirely locally**, with no server, on a laptop, phone or in the browser. Example product: an offline notes assistant that summarizes and answers questions over your own documents, or an offline meeting transcription + summary app. The focus is an **efficiency benchmark**: model size, speed, memory, battery and quality.

## Why it matters
- Small models keep getting better, and privacy and cost push inference onto devices.
- It shows you understand inference optimization, not just calling APIs.

## Skills demonstrated
Quantization (GGUF/ONNX/int4), inference runtimes (llama.cpp, ONNX Runtime, MLX, WebGPU), system benchmarking, quality-vs-efficiency trade-offs, app packaging.

## Scope
**MVP**
- Pick one platform: **browser** (WebLLM / Transformers.js + WebGPU), **desktop** (llama.cpp/Ollama + Tauri/Electron/Streamlit) or **Android** (MediaPipe LLM / ONNX Runtime Mobile).
- Feature: summarization + Q&A over local notes (a mini RAG with a small local embedding model).
- Benchmark 3–5 small models × 2–3 quantization levels:
  tokens/s, time-to-first-token, peak RAM, file size, quality score on a small eval set.

**Stretch**
- Local speech-to-text (whisper.cpp / faster-whisper) for offline meeting transcription.
- Speculative decoding or a draft model; measure the speedup.
- Compare devices (laptop CPU vs GPU vs phone).

## Tech stack
llama.cpp / Ollama, MLX (Mac), ONNX Runtime, WebLLM / Transformers.js, whisper.cpp, Tauri/Electron (desktop) or Kotlin + MediaPipe (Android).

## Milestones
1. **Week 1:** Benchmark harness + quality eval set; test models & quantization.
2. **Week 2:** Build the local app (mini RAG + summarization).
3. **Week 3:** Optimization, packaging (installer / web demo), benchmark report.

## Evaluation
| Metric | Notes |
|---|---|
| Tokens/s, TTFT | Speed |
| Peak RAM, model size | Device feasibility |
| Quality score (small eval) | Effect of quantization |
| Battery consumption (optional) | For mobile/laptop |

Key visual: a **quality vs tokens/s scatter plot**, with point size = RAM.

## Common pitfalls
- Benchmarking without warmup or without recording hardware specs.
- Choosing a model too large for the target device.
- Ignoring the model license when distributing the app.

## Open-source angle
- Ship the app as an open-source release (GitHub Releases, Flathub/Homebrew, or a static web demo).
- Publish the benchmark data with hardware specs so others can add their devices (a community-fed table).
- Contribute benchmark results, bug reports or fixes to llama.cpp, MLX or WebLLM.

## How to present it
- **CV:** "Built an offline notes assistant (llama.cpp + local embeddings) on a 16GB laptop; compared 12 model/quantization configs; Q4 kept 95% of quality at 2.3× speed."

## References
- llama.cpp, MLX, WebLLM, Transformers.js, ONNX Runtime documentation
- Articles on k-quants/GGUF in the llama.cpp repo
