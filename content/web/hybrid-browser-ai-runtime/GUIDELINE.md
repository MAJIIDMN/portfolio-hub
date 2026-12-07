# Hybrid In-Browser AI Runtime

**Level:** ⭐⭐ · **Role:** Full-stack Engineer / AI Engineer · **Estimate:** 2–3 weeks

Build a web feature (private note summarizer, form autofill, or offline translator) that runs AI **in the user's browser first** and falls back to a server only when it must. A small runtime picks, per device and per task, between the browser's **built-in model** (Chrome Prompt API), a **WebGPU** model (WebLLM or Transformers.js), a **WebAssembly** fallback and a **server API**. The key question: **when is client-side AI good enough, and what does it cost the user in download, memory and battery?**

## Why it matters
- Client-side AI became practical in 2026: WebGPU reaches roughly 86% of users, and Chrome's Prompt API has been stable on the open web since Chrome 148.
- Running in the tab means no inference bill, offline support and data that never leaves the device, which matters for privacy-sensitive products.
- Real engineering lives in the trade-offs: model download size, cold start, VRAM limits, uneven browser support and quality gaps.

## Skills demonstrated
WebGPU and Wasm inference, Chrome built-in AI APIs, capability detection and progressive enhancement, Web Workers and streaming, Cache Storage/OPFS for model weights, service workers and offline UX, performance profiling (memory, INP), quality evaluation across runtimes, privacy design.

## Scope
**MVP**
- One AI feature with a clear task and a 100–200 item eval set (for example summaries rated against references).
- A runtime router with three tiers: built-in model → WebGPU model → server API; decisions based on detected capabilities and a quality floor.
- Model weights cached across visits; inference in a Web Worker so the UI stays responsive.
- **Baseline:** server-only implementation of the same feature.

**Stretch**
- Wasm (CPU) tier for devices without WebGPU.
- Measure on a device matrix (low-end Android, mid laptop, Apple silicon) and publish the table.
- Hybrid split: embeddings on device, generation on server; compare privacy and cost.
- Package the router as an npm library with a tiny API.

## Architecture
```
UI ─► AI router (capability probe + quality floor + user setting)
        ├─► Built-in model (Prompt API)
        ├─► WebGPU model in Web Worker (WebLLM / Transformers.js) ◄─ cached weights (OPFS)
        ├─► Wasm CPU fallback (stretch)
        └─► Server API (last resort, opt-in for private data)
Telemetry (local, anonymized): tier chosen, latency, failures
```

## Tech stack
TypeScript, Chrome Prompt API, WebLLM (`@mlc-ai/web-llm`), Transformers.js (`@huggingface/transformers`), Web Workers, OPFS/Cache Storage, a service worker (Workbox), any framework, Playwright for cross-browser tests, a small server endpoint (any provider) for the fallback.

## Milestones
1. **Week 1:** Feature + eval set; server baseline; WebGPU tier in a worker with cached weights.
2. **Week 2:** Built-in model tier, router, capability probes, offline mode.
3. **Week 3:** Device matrix measurements, quality comparison, write-up and demo.

## Evaluation
| Metric | Notes |
|---|---|
| Quality per tier | Same eval set; report the gap to the server model |
| Time to first token / total latency | Cold (first visit) and warm (cached) |
| Download size and peak memory | Per model; include VRAM where measurable |
| Coverage | Share of target devices served without the server |
| Server cost avoided | Requests that never left the device |
| UI responsiveness | INP during inference |

## Common pitfalls
- Downloading a 700 MB model on first click without consent, progress or a cancel button.
- Running inference on the main thread and freezing the page.
- Assuming the built-in model is always present: it needs supported hardware and free disk.
- Comparing only speed and ignoring quality; a fast wrong summary is not a win.

## Open-source angle
- Publish the router as an npm package with clear capability-detection logic.
- Publish the device-matrix benchmark so others can add devices.
- Contribute examples or fixes to WebLLM or Transformers.js.

## How to present it
- **CV:** "Built an in-browser AI feature that served X% of users fully on-device (built-in model or WebGPU) at Y% of server quality, cutting inference cost by Z% with offline support."

## References
- web.dev, "The client-side AI stack"
- Chrome for Developers: Prompt API and built-in AI docs
- WebLLM and Transformers.js documentation; caniuse WebGPU table
- Related: `finetuning-slm/on-device-edge-ai` (model side), `web/server-first-rendering-benchmark`, `web/local-first-collab-app`
