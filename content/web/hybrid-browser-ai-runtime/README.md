# 🧠 Hybrid In-Browser AI Runtime

> An AI feature that runs on the user's device first (built-in model or WebGPU) and falls back to a server only when needed, measured for quality, latency, memory and cost.

## Results
| Tier | Quality vs server | TTFT (cold / warm) | Download | Peak memory | Device coverage |
|---|---|---|---|---|---|
| Server API (baseline) | 100% | | – | – | 100% |
| Built-in model | | | – | | |
| WebGPU model | | | | | |

## Quickstart
```bash
pnpm install && pnpm dev     # open in a WebGPU-capable browser
pnpm bench --devices devices.json
```
