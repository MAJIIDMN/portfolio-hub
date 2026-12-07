# Sandboxed Plugin System with WebAssembly Components

**Level:** ⭐⭐⭐ · **Role:** Full-stack Engineer · **Estimate:** 3–4 weeks

Give a web app a **plugin system where users upload untrusted code in any language** (Rust, Go, Python, JavaScript) and it runs safely, both on the server and in the browser. Plugins are **WebAssembly components** with a typed interface defined in WIT, executed with Wasmtime on the server and jco in the browser, under strict limits on CPU, memory and capabilities. The key question: **can Wasm components replace containers or JS `eval` for user extensibility, at what overhead?**

## Why it matters
- WASI 0.3 is the current stable release and brings native async to the Component Model; Wasmtime runs 0.3 components by default.
- Plugin and extension systems (data transforms, webhooks, AI tool sandboxes, edge functions) are a common product need, and sandboxing untrusted code is a hard, visible skill.
- It also gives AI agents a safe place to run generated code.

## Skills demonstrated
WIT interface design, the Component Model and WASI, Wasmtime embedding (fuel, epoch interruption, memory limits), jco for browser and Node execution, capability-based security, multi-language toolchains, plugin versioning and distribution, benchmarking against containers and V8 isolates, threat modelling.

## Scope
**MVP**
- A host app (for example, a data pipeline or a webhook router) with a WIT world such as `transform(record) -> result<record, error>`.
- Example plugins in at least two languages, built in CI.
- Server host in Rust or Node with per-call CPU (fuel/epoch) and memory limits, and no filesystem or network unless granted.
- Same plugins running in the browser via jco for live preview.
- **Baseline:** the same plugins as Docker containers (or a Node `vm` sandbox) for overhead and isolation comparison.

**Stretch**
- Capability grants per plugin (`http` to an allow-list only) with an audit log.
- A plugin registry with signed components and semantic versioning of WIT worlds.
- Async plugins using WASI 0.3 streams.
- Fuzz the host boundary with malformed components and hostile inputs.

## Architecture
```
Plugin source (Rust / Go / Py / JS) ─► build ─► .wasm component (+ signature)
                                                   │
                ┌──────────────────────────────────┴────────────────────┐
     Server host (Wasmtime: fuel, memory caps, granted caps)    Browser host (jco)
                └──────────── same WIT world: transform(record) ────────┘
Registry (versions, signatures) · Audit log · Benchmarks vs containers
```

## Tech stack
Rust or Node.js host, Wasmtime, `wit-bindgen`, `cargo-component`, componentize-py, TinyGo or a Go component toolchain, jco, wasm-tools, Sigstore or cosign for signing, k6 or hyperfine for benchmarks, Docker for the baseline.

## Milestones
1. **Week 1:** WIT world, Rust host, first Rust plugin, resource limits.
2. **Week 2:** Second-language plugin, browser host via jco, CI builds.
3. **Week 3:** Container baseline, benchmarks, hostile-plugin test suite.
4. **Week 4:** Capability grants or registry (stretch), write-up and security notes.

## Evaluation
| Metric | Notes |
|---|---|
| Cold start per plugin | Wasm instantiate vs container start |
| Per-call overhead (p50/p99) | Host ↔ guest boundary |
| Memory per instance | Density on one machine |
| Isolation tests passed | Infinite loops, memory bombs, FS/network escape attempts |
| Language parity | Same results from every language's plugin |
| Artifact size | Per language |

## Common pitfalls
- Granting WASI capabilities by default; start with none.
- No CPU limit, so one `loop {}` stalls the host. Use fuel or epoch interruption.
- Assuming every language toolchain supports WASI 0.3; check, and keep a 0.2 path.
- Changing the WIT world without versioning, which breaks every published plugin.

## Open-source angle
- Publish the host as a reusable library and the hostile-plugin test suite.
- Contribute examples or docs to `wit-bindgen`, jco or componentize-py.
- Write up the overhead comparison with reproducible scripts.

## How to present it
- **CV:** "Built a multi-language plugin system on WebAssembly components (Wasmtime + jco); X ms cold start vs Y ms for containers, Z× density, all N sandbox-escape tests blocked."

## References
- WASI.dev releases and roadmap; Component Model book (Bytecode Alliance)
- Wasmtime documentation (fuel, epochs, resource limits)
- Related: `agents/coding-agent-swebench` (sandboxed execution), `agents/data-analyst-agent`, `ai-microservices/ai-api-platform`
