# Real-Time Voice Agent (Multilingual)

**Level:** ⭐⭐⭐ · **Role:** AI Engineer · **Estimate:** 4 weeks

A voice agent you can talk to in real time, for example a **customer-service** agent for an online store, a **clinic receptionist** (scheduling) or a **language tutor**. Pipeline: VAD → STT → LLM (with tools) → TTS, streamed end to end, with a focus on **latency** and **turn-taking** (barge-in). Support English plus at least one more language you can evaluate (Spanish, Hindi, Indonesian, Arabic, ...).

## Why it matters
- Voice AI is one of the fastest-growing categories (call centers, assistants). Latency and natural conversation are real engineering problems.
- Measured multilingual voice agents are still rare in portfolios.

## Skills demonstrated
Audio streaming (WebRTC/WebSocket), VAD and endpointing, STT/TTS, LLM tool use, per-stage latency optimization, conversation evaluation (WER, task success).

## Scope
**MVP**
- A streaming pipeline: Silero VAD → STT (faster-whisper / a multilingual STT API) → streaming LLM → streaming TTS (e.g. Piper, Kokoro, `facebook/mms-tts-*`, or an API TTS).
- Barge-in: the user can interrupt the agent.
- 2–3 tools: check order status (mock DB), book an appointment, FAQ (a small RAG).
- Per-stage latency instrumentation; target voice-to-voice < 1.5 s (depends on hardware/API).

**Stretch**
- Compare cascade (STT→LLM→TTS) vs a speech-to-speech / realtime API model.
- Telephony (Twilio/SIP) for real phone calls to a demo number.
- Robustness to noise and accents.

## Architecture
```
Mic ─WebRTC─► VAD ─► STT (streaming) ─► LLM (streaming + tools) ─► TTS (streaming) ─► Speaker
               ▲                                                         │
               └────────────────── barge-in: stop TTS ◄───────────────────┘
```

## Tech stack
Pipecat or LiveKit Agents (voice agent frameworks), Silero VAD, faster-whisper / STT API, an LLM API with streaming, TTS (Piper / Kokoro / MMS-TTS / API), FastAPI, WebRTC.

## Milestones
1. **Week 1:** A non-streaming end-to-end pipeline + per-stage latency measurements.
2. **Week 2:** Streaming + barge-in; latency optimization.
3. **Week 3:** Tools & business scenarios; a conversation eval set (scripts + recordings).
4. **Week 4:** Evaluation, demo video/call, documentation.

## Evaluation
| Metric | Notes |
|---|---|
| Voice-to-voice latency p50/p95 | From the user finishing speech to the first audio |
| STT WER per language | On test recordings, including noise |
| Task success rate | Scenarios (e.g. reschedule an appointment) completed correctly |
| Barge-in responsiveness | Time for TTS to stop after the user speaks |
| MOS / naturalness rating | Ratings from 5–10 people (optional) |

## Common pitfalls
- Measuring latency only locally, without real network conditions.
- Endpointing too aggressive (cuts the user off) or too slow.
- Recording other people's voices for evaluation without consent.

## Open-source angle
- Release the agent as a template repo (`docker compose up` + a hosted demo) others can fork.
- Publish your latency benchmarks across STT/TTS/LLM combinations.
- Contribute a language recipe, bug fix or example to Pipecat or LiveKit Agents.

## How to present it
- **CV:** "Built a real-time multilingual voice agent (Pipecat + Whisper + LLM + TTS) with p50 voice-to-voice latency X ms, barge-in, and Y% task success on 30 scenarios."
- **Demo:** a video of a conversation or a demo phone number is highly memorable.

## References
- Pipecat, LiveKit Agents documentation
- Silero VAD, faster-whisper, Meta MMS TTS
- Articles on the voice-AI latency budget
