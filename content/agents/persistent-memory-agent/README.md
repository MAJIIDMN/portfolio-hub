# 🧠 Persistent Memory Agent

> An agent that remembers preferences, history and its own failures across sessions, with memory the user can inspect and edit.

## Memory types
| Type | Contents | Example |
|---|---|---|
| Semantic | Facts & preferences | |
| Episodic | Session summaries | |
| Procedural | Lessons from failures | |

## Results
| Variant | Cross-session recall | Update correctness | Task success (repeated) | Token overhead |
|---|---|---|---|---|
| No memory | | | | 0 |
| Semantic + episodic | | | | |
| + Failure memory | | | | |

## Quickstart
```bash
docker compose up -d && uv sync && make eval && make serve
```
