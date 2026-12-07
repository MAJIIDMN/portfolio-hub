# 🧩 Sandboxed Plugins with WebAssembly Components

> Users upload plugins in any language; the same WebAssembly component runs safely on the server (Wasmtime) and in the browser (jco), with strict CPU, memory and capability limits.

## Results
| Runtime | Cold start | Call overhead p50/p99 | Memory/instance | Escape tests blocked |
|---|---|---|---|---|
| Docker container (baseline) | | | | |
| Wasm component (Wasmtime) | | | | |
| Wasm component (browser, jco) | | | | |

## Quickstart
```bash
make plugins            # build example plugins (Rust, Python)
cargo run -p host -- run plugins/redact.wasm < sample.jsonl
pnpm --dir web dev      # browser preview via jco
```
