# Local-First Collaborative App

**Level:** ⭐⭐⭐ · **Role:** Full-stack Engineer · **Estimate:** 3–4 weeks

Build a **local-first** collaborative web app (e.g. a kanban board or a notes app with an AI assistant): data lives on the device first, the app works **fully offline**, edits sync in the background, and concurrent edits merge **without conflicts** using CRDTs or a sync engine. The key question: **how does a local-first architecture compare with a classic request/response app on perceived speed, offline behaviour and engineering complexity?**

## Why it matters
- Local-first and sync engines (Automerge, Yjs, ElectricSQL, Zero, PowerSync, Jazz and others) are one of the most active areas of web architecture.
- Instant UI and offline support are now user expectations; the hard parts (conflicts, schema migrations, auth on synced data) are real engineering.
- It is a strong, demoable project: open two browsers, pull the network cable, edit both, reconnect.

## Skills demonstrated
CRDTs and conflict resolution, sync protocols, client-side databases (IndexedDB, SQLite in WASM/OPFS), optimistic UI, offline-first PWAs (service workers), permissions on synced data, schema migration on clients, real-time presence, testing distributed behaviour.

## Scope
**MVP**
- A collaborative board/notes app with real-time multi-user editing and presence.
- Local storage on the client (IndexedDB or SQLite-in-the-browser) as the primary source of truth for the UI.
- Sync via a CRDT library (Automerge or Yjs) **or** a sync engine over Postgres.
- Full offline mode as a PWA; queued edits merge on reconnect.
- **Baseline:** the same app as a classic REST app with server-side state.
- A test harness that simulates concurrent offline edits and checks convergence.

**Stretch**
- Compare two approaches (CRDT library vs Postgres sync engine) on the same app.
- Per-document permissions and revoking access to already-synced data.
- An on-device AI feature (summarize a board) that also works offline, e.g. with WebGPU via WebLLM or transformers.js.
- End-to-end encryption of synced documents.

## Architecture
```
Browser A                         Browser B
UI ◄──► local DB (IndexedDB/SQLite) UI ◄──► local DB
          │   CRDT / sync engine        │
          └────────► Sync server ◄──────┘
                       │
                  Postgres (durable copy, auth, permissions)
```

## Tech stack
React or Svelte, Automerge or Yjs, or a sync engine (ElectricSQL, Zero, PowerSync), IndexedDB / SQLite WASM (OPFS), service workers (Workbox), Postgres, WebSockets, Playwright with network emulation, optionally WebLLM/transformers.js.

## Milestones
1. **Week 1:** Classic REST baseline + data model + convergence test harness.
2. **Week 2:** Local-first version with sync and presence.
3. **Week 3:** Offline PWA, permissions, schema migration.
4. **Week 4:** Second approach or on-device AI, measurements, report.

## Evaluation
| Metric | Notes |
|---|---|
| Interaction latency (p95) | Local-first vs REST, on a 3G profile |
| Convergence | All replicas equal after randomized concurrent offline edits |
| Sync time after reconnect | For N queued edits |
| Storage and bandwidth | Per user per day |
| Complexity | LOC, number of edge cases handled |

## Common pitfalls
- Assuming CRDTs remove all conflicts: they merge automatically, but merges can still be semantically wrong. Design the data model carefully.
- Forgetting authorization: everything synced to a client is readable by that client.
- Unbounded document history growth.
- Schema changes that break old offline clients.

## Open-source angle
- Publish the convergence test harness as a reusable tool.
- Contribute examples or bug reports to the CRDT/sync library you use.
- Write up the comparison of approaches.

## How to present it
- **CV:** "Built a local-first collaborative app (Yjs + IndexedDB + PWA); p95 interaction latency X ms vs Y ms for the REST version, full offline support, convergence verified on N randomized concurrent-edit scenarios."

## References
- Ink & Switch, "Local-first software: you own your data, in spite of the cloud"
- Automerge and Yjs documentation; localfirst.fm and the Local-First Web community
- Related: `finetuning-slm/on-device-edge-ai`
