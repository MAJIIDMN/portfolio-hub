# 🤝 A2A Agent Network

> Independent agents built with different frameworks discover and delegate to each other over the Agent2Agent (A2A) protocol, measured against an in-process baseline.

![trace](docs/images/trace.gif)

## Agents
| Agent | Framework | Skills | Agent Card |
|---|---|---|---|
| Host | | discovery, delegation, merge | |
| Data | LangGraph | open-data queries (via MCP) | `/.well-known/agent-card.json` |
| Research | Google ADK | web search, citations | `/.well-known/agent-card.json` |
| Writer | Claude Agent SDK | report composition | `/.well-known/agent-card.json` |

## Results (N tasks)
| Setup | Task success | p95 latency | Overhead / delegation | Success under failures | Cost/task |
|---|---|---|---|---|---|
| In-process baseline | | | – | | |
| A2A network | | | | | |
| A2A + retries/reroute | | | | | |

## Quickstart
```bash
cp .env.example .env
docker compose up --build
open http://localhost:8501
```
