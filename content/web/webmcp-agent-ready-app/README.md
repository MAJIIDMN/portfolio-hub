# 🤝 Agent-Ready Web App with WebMCP

> A web app that exposes its flows to browser agents as typed WebMCP tools, with user confirmation for consequential actions, measured against a screenshot-driven agent.

## Results
| Agent path | Task success | Steps/task | Cost/task | Unsafe actions | Injection resistance |
|---|---|---|---|---|---|
| Screenshot/DOM agent (baseline) | | | | | |
| WebMCP tools | | | | | |

## Quickstart
```bash
pnpm install && cp .env.example .env   # add your WebMCP origin-trial token
pnpm dev
pnpm eval --suite tasks/ --agent webmcp
```
