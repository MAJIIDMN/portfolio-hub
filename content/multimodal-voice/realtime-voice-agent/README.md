# 🎙️ Multilingual Voice Agent

> A real-time voice agent for customer service: interruptible, tool-using, with latency measured per stage.

▶️ [Demo video](docs/demo.mp4)

## Latency budget
| Stage | p50 | p95 |
|---|---|---|
| VAD endpointing | | |
| STT | | |
| LLM first token | | |
| TTS first audio | | |
| **Total voice-to-voice** | | |

## Quality
| Metric | Value |
|---|---|
| WER (clean / noisy) per language | |
| Task success (N scenarios) | |

## Run
```bash
uv sync && cp .env.example .env && make serve   # open http://localhost:7860
```
