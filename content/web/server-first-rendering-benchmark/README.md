# ⚡ Server-First Rendering Benchmark

> One app, four rendering architectures (SPA, RSC, islands, hypermedia), compared on Core Web Vitals, JS shipped and developer cost.

## Results (p75, mobile profile)
| Variant | LCP | INP | CLS | JS (KB) | LOC |
|---|---|---|---|---|---|
| SPA (Vite + React) | | | | | |
| Next.js RSC | | | | | |
| Astro islands | | | | | |
| htmx + templates | | | | | |

## Quickstart
```bash
pnpm install && pnpm -r build && pnpm bench
```
